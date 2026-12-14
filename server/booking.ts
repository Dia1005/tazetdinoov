/**
 * Booking request handler — runtime-agnostic (Web Request/Response).
 * Used by the Vercel function in /api and by the Vite dev server.
 * Delivers to Telegram and/or a JSON webhook configured via env vars.
 * If no channel is configured it returns 503 — the UI then shows the error state,
 * never a fake success.
 */
import { bookingSchema, type Booking } from '../src/lib/bookingSchema'

type Env = Record<string, string | undefined>

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const MIN_FILL_MS = 3000
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > MAX_PER_WINDOW
}

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  })

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function formatMessage(b: Booking) {
  const rows: [string, string][] = [
    ['Имя', b.name],
    ['Контакт', `${b.contactMethod}: ${b.contact}`],
    ['Формат', b.eventFormat],
    ['Дата', b.eventDate.split('-').reverse().join('.')],
    ['Гостей', b.guests],
    ['О событии', b.description],
    ['Комментарий', b.comments],
  ]
  return (
    '<b>Новая заявка с сайта</b>\n\n' +
    rows
      .filter(([, v]) => v)
      .map(([k, v]) => `<b>${k}:</b> ${escapeHtml(v)}`)
      .join('\n')
  )
}

async function deliver(b: Booking, env: Env) {
  const jobs: Promise<Response>[] = []
  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
    jobs.push(
      fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          chat_id: env.TELEGRAM_CHAT_ID,
          text: formatMessage(b),
          parse_mode: 'HTML',
        }),
      }),
    )
  }
  if (env.BOOKING_WEBHOOK_URL) {
    const data = {
      name: b.name,
      contactMethod: b.contactMethod,
      contact: b.contact,
      eventFormat: b.eventFormat,
      eventDate: b.eventDate,
      guests: b.guests,
      description: b.description,
      comments: b.comments,
    }
    jobs.push(
      fetch(env.BOOKING_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          type: 'event_request',
          receivedAt: new Date().toISOString(),
          ...data,
        }),
      }),
    )
  }
  if (!jobs.length) return 'not_configured' as const
  const results = await Promise.allSettled(jobs)
  return results.some((r) => r.status === 'fulfilled' && r.value.ok)
    ? ('ok' as const)
    : ('failed' as const)
}

export async function handleBooking(request: Request, env: Env, ip = 'unknown') {
  if (request.method !== 'POST') return json(405, { ok: false, error: 'method_not_allowed' })
  if (!request.headers.get('content-type')?.includes('application/json'))
    return json(415, { ok: false, error: 'unsupported_media_type' })
  if (rateLimited(ip)) return json(429, { ok: false, error: 'too_many_requests' })

  let raw: unknown
  try {
    const text = await request.text()
    if (text.length > 10_000) return json(413, { ok: false, error: 'payload_too_large' })
    raw = JSON.parse(text)
  } catch {
    return json(400, { ok: false, error: 'invalid_json' })
  }

  const parsed = bookingSchema.safeParse(raw)
  if (!parsed.success) {
    return json(422, { ok: false, error: 'validation', fields: parsed.error.flatten().fieldErrors })
  }

  // Bots: honeypot filled or form submitted inhumanly fast. Reject quietly.
  if (parsed.data.website || Date.now() - parsed.data.startedAt < MIN_FILL_MS) {
    return json(400, { ok: false, error: 'rejected' })
  }

  try {
    const result = await deliver(parsed.data, env)
    if (result === 'ok') return json(200, { ok: true })
    if (result === 'not_configured') {
      console.error('[booking] No delivery channel configured (see .env.example)')
      return json(503, { ok: false, error: 'not_configured' })
    }
    console.error('[booking] Delivery failed')
    return json(502, { ok: false, error: 'delivery_failed' })
  } catch {
    console.error('[booking] Delivery error')
    return json(502, { ok: false, error: 'delivery_failed' })
  }
}

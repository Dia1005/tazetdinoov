/** Serves POST /api/booking during `vite dev` / `vite preview` using the same handler as production. */
import type { Plugin, Connect } from 'vite'
import { loadEnv } from 'vite'
import { handleBooking } from './booking'

export function bookingDevApi(): Plugin {
  let env: Record<string, string> = {}
  const middleware: Connect.NextHandleFunction = async (req, res, next) => {
    if (!req.url?.startsWith('/api/booking')) return next()
    const chunks: Buffer[] = []
    for await (const c of req) chunks.push(c as Buffer)
    const request = new Request(`http://localhost${req.url}`, {
      method: req.method,
      headers: req.headers as Record<string, string>,
      body: req.method === 'POST' ? Buffer.concat(chunks) : undefined,
    })
    const response = await handleBooking(request, env, req.socket.remoteAddress ?? 'local')
    res.statusCode = response.status
    response.headers.forEach((v, k) => res.setHeader(k, v))
    res.end(await response.text())
  }
  return {
    name: 'booking-dev-api',
    configResolved(config) {
      env = loadEnv(config.mode, process.cwd(), '')
    },
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

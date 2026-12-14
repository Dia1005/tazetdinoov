/** Event formats a visitor can pick on a format card. */
export const eventFormats = {
  Свадьба: 'свадьбу',
  'Частное событие': 'частное событие',
  Корпоратив: 'корпоратив',
  'Особое событие': 'особое событие',
  Другое: 'мероприятие',
} as const

export type EventFormat = keyof typeof eventFormats

/** Scroll to the contact section, optionally remembering the chosen format for the message. */
export function goToContact(format?: EventFormat) {
  if (format)
    window.dispatchEvent(new CustomEvent<EventFormat>('contact:format', { detail: format }))
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.setTimeout(
    () => document.getElementById('contact-first')?.focus({ preventScroll: true }),
    700,
  )
}

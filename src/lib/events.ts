import type { eventFormats } from './bookingSchema'

export type EventFormat = (typeof eventFormats)[number]

/** Scroll to the booking form, optionally preselecting an event format. */
export function goToBooking(format?: EventFormat) {
  if (format)
    window.dispatchEvent(new CustomEvent<EventFormat>('booking:format', { detail: format }))
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.setTimeout(
    () => document.getElementById('field-name')?.focus({ preventScroll: true }),
    700,
  )
}

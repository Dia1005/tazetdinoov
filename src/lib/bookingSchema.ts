import { z } from 'zod'

export const contactMethods = ['WhatsApp', 'Phone', 'Email', 'Instagram'] as const
export const eventFormats = [
  'Wedding',
  'Private event',
  'Corporate event',
  'Special event',
  'Something else',
] as const

const clean = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep it under ${max} characters`)
    // eslint-disable-next-line no-control-regex
    .transform((s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ''))

export const bookingSchema = z.object({
  name: clean(80).pipe(z.string().min(2, 'Tell me your name')),
  contactMethod: z.enum(contactMethods, { error: 'Pick how to reach you' }),
  contact: clean(120).pipe(z.string().min(3, 'Where should I answer?')),
  eventFormat: z.enum(eventFormats, { error: 'Pick a format' }),
  eventDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Pick a date')
    .refine((d) => !Number.isNaN(Date.parse(d)), 'Pick a valid date'),
  description: clean(2000).pipe(z.string().min(10, 'A couple of sentences, please')),
  guests: clean(20).optional().default(''),
  comments: clean(1000).optional().default(''),
  /** Honeypot — must stay empty. */
  website: z.string().max(0).optional().default(''),
  /** Time the form was rendered (ms). Used as a simple bot filter. */
  startedAt: z.number().int().nonnegative(),
})

export type BookingInput = z.input<typeof bookingSchema>
export type Booking = z.output<typeof bookingSchema>

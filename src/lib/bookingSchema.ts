import { z } from 'zod'

export const contactMethods = ['WhatsApp', 'Telegram', 'Телефон', 'Email', 'Instagram'] as const
export const eventFormats = [
  'Свадьба',
  'Частное событие',
  'Корпоратив',
  'Особое событие',
  'Другое',
] as const

const clean = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Не больше ${max} символов`)
    // eslint-disable-next-line no-control-regex
    .transform((s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ''))

export const bookingSchema = z.object({
  name: clean(80).pipe(z.string().min(2, 'Как вас зовут?')),
  contactMethod: z.enum(contactMethods, { error: 'Выберите способ связи' }),
  contact: clean(120).pipe(z.string().min(3, 'Куда вам ответить?')),
  eventFormat: z.enum(eventFormats, { error: 'Выберите формат' }),
  eventDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Выберите дату')
    .refine((d) => !Number.isNaN(Date.parse(d)), 'Укажите корректную дату'),
  description: clean(2000).pipe(z.string().min(10, 'Пару предложений, пожалуйста')),
  guests: clean(20).optional().default(''),
  comments: clean(1000).optional().default(''),
  /** Honeypot — must stay empty. */
  website: z.string().max(0).optional().default(''),
  /** Time the form was rendered (ms). Used as a simple bot filter. */
  startedAt: z.number().int().nonnegative(),
})

export type BookingInput = z.input<typeof bookingSchema>
export type Booking = z.output<typeof bookingSchema>

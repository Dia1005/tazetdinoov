/**
 * Editable business information — single source of truth.
 * Leave a field empty until the real value is confirmed: every integration
 * (WhatsApp, Instagram, email, phone) stays hidden while its value is empty.
 * Never put placeholder or invented values here.
 */
export const siteConfig = {
  name: 'Даниил Тазетдинов',
  /** Full profile URL, e.g. https://instagram.com/<handle> */
  instagramUrl: 'https://www.instagram.com/tazetdinoov/',
  /** International format, digits only, e.g. 79991234567 */
  whatsappNumber: '79241501227',
  /** Full Telegram link, e.g. https://t.me/<username> */
  telegramUrl: 'https://t.me/tazetdinoov',
  email: '',
  phone: '',
  location: '',
  whatsappMessage: 'Здравствуйте, Даниил! Хочу обсудить мероприятие.',
  /** Production URL (canonical / Open Graph) once the domain is connected. */
  siteUrl: '',
} as const

/** WhatsApp link with a prefilled message; empty while the number is not configured. */
export const whatsappLink = (message: string = siteConfig.whatsappMessage) =>
  siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
    : ''

export const whatsappHref = whatsappLink()

/** Display forms of the handles, derived from the configured links. */
export const handleFrom = (url: string) =>
  url ? '@' + url.replace(/\/+$/, '').split('/').pop()!.split('?')[0] : ''

export const whatsappDisplay = siteConfig.whatsappNumber.replace(
  /^(\d)(\d{3})(\d{3})(\d{2})(\d{2})$/,
  '+$1 $2 $3-$4-$5',
)

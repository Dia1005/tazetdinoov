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

export const whatsappHref = siteConfig.whatsappNumber
  ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`
  : ''

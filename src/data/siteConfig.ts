/**
 * Editable business information — single source of truth.
 * Leave a field empty until the real value is confirmed: every integration
 * (WhatsApp, Instagram, email, phone) stays hidden while its value is empty.
 * Never put placeholder or invented values here.
 */
export const siteConfig = {
  name: 'Daniil Tazetdinoov',
  /** Full profile URL, e.g. https://instagram.com/<handle> */
  instagramUrl: '',
  /** International format, digits only, e.g. 79991234567 */
  whatsappNumber: '',
  email: '',
  phone: '',
  location: '',
  whatsappMessage: "Hello, Daniil! I'd like to discuss an event.",
  /** Production URL (canonical / Open Graph) once the domain is connected. */
  siteUrl: '',
} as const

export const whatsappHref = siteConfig.whatsappNumber
  ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`
  : ''

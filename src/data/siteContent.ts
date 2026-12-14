/**
 * Site copy. All texts are PROPOSED brand copy from PROJECT.md and
 * must be approved by Daniil before publication.
 */
import { photos } from './photos'

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'formats', label: 'Formats' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
] as const

export const hero = {
  first: 'Daniil',
  last: 'Tazetdinoov',
  statement: 'Events are not supposed to be boring.',
  description:
    'Event host for people who want something more than the standard celebration formula.',
  primaryCta: "Let's talk about your event",
  secondaryCta: 'Get to know me',
  labels: ['Event host / Human experience', 'Status: ready to celebrate'],
}

export const about = {
  heading: ['The human', 'behind the party.'],
  paragraphs: [
    'An event is not just a schedule, a microphone and a room full of people.',
    'It’s about energy, people, unexpected moments and an atmosphere that stays with you long after the lights go out.',
    'I’m Daniil. I host events of different formats and believe every celebration deserves its own personality.',
  ],
  highlight: 'Less formality. More personality.',
}

export const formats = {
  heading: 'What are we celebrating?',
  items: [
    {
      id: 'weddings',
      title: 'Weddings',
      text: 'A celebration centered around the couple, their people and their story.',
      photo: photos.formats.weddings,
    },
    {
      id: 'private',
      title: 'Private events',
      text: 'Birthdays, anniversaries and personal celebrations.',
      photo: photos.formats.private,
    },
    {
      id: 'corporate',
      title: 'Corporate events',
      text: 'Company celebrations, professional gatherings and corporate occasions.',
      photo: photos.formats.corporate,
    },
    {
      id: 'special',
      title: 'Special events',
      text: 'Custom formats and unconventional event concepts.',
      photo: photos.formats.special,
    },
  ],
  ctaLead: 'Have something different in mind?',
  cta: 'Tell me about it',
}

export const approach = {
  heading: 'Not a script. An experience.',
  principles: [
    { title: 'Personality', text: 'Every event has its own people, atmosphere and character.' },
    {
      title: 'Connection',
      text: 'The focus is on creating a natural connection between the host and the audience.',
    },
    {
      title: 'Adaptability',
      text: 'Different formats require different approaches. The event should feel appropriate to its audience and purpose.',
    },
  ],
}

export const portfolio = {
  heading: 'Proof of vibe.',
  sub: 'The moments speak.',
}

export const process = {
  heading: 'How does this work?',
  steps: [
    { title: 'You reach out', text: 'Tell Daniil about your event.' },
    { title: 'We discuss the details', text: 'Discuss the format, date and expectations.' },
    { title: 'We make it happen', text: 'Agree on the details and move forward.' },
  ],
  cta: 'Start a conversation',
}

export const contact = {
  heading: ['Your event.', 'My microphone.'],
  copy: 'Have an event in mind? Tell me a little about it. Let’s see what we can create.',
  submit: 'Send event request',
  success: 'Request received. Now the good part begins.',
  error: 'Something went wrong. Please try again or contact Daniil directly.',
}

export const footer = {
  tagline: 'Event host. Different energy.',
}

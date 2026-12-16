import subharmonicLogo from '../assets/subharmonic-logo-wordmark.png';
import speakerWireframe from '../assets/speaker-rig-wireframe.png';
import littleSoundsLogo from '../assets/little-sounds-logo.png';
import duckNMooseLogo from '../assets/duck-n-moose-logo.png';
import rigPhoto1 from '../assets/rig-photo-1.webp';
import rigPhoto2 from '../assets/rig-photo-2.webp';
import storyLittleSounds from '../assets/story-little-sounds.webp';

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const siteConfig = {
  brandName: 'SUBHARMONIC SESSIONS',
  shortName: 'SUBHARMONIC',
  logoWordmark: subharmonicLogo,
  speakerWireframe,
  region: 'LAFAYETTE / SOUTH LOUISIANA',
  tagline: 'Sound · Production · Curated · Locally',
  subtitle:
    'An underground bass, 140, and custom horn-loaded sound system showcase series built in South Louisiana by Little Sounds & Duck N’ Moose Productions.',

  partnerLogos: [
    {
      id: 'little-sounds',
      name: 'Little Sounds',
      handle: '@_littlesounds',
      src: littleSoundsLogo,
    },
    {
      id: 'duck-n-moose',
      name: "Duck N' Moose Productions",
      handle: 'Duck N’ Moose',
      src: duckNMooseLogo,
    },
  ],

  rigPhotos: [
    {
      id: 'rig-stack',
      src: rigPhoto1,
      caption: 'Hand-built Baltic birch folded-horn subwoofers & custom tops — powered by Little Sounds.',
      alt: 'Little Sounds custom Baltic birch horn-loaded speaker stack on stage',
    },
    {
      id: 'rig-live',
      src: rigPhoto2,
      caption: 'Late-night sound system session — tuned for physical sub-bass clarity in intimate rooms.',
      alt: 'Subharmonic Sessions live DJ booth and custom horn speakers in fog and stage lighting',
    },
  ],

  originStory: {
    heading: 'Built From Scratch in Lafayette',
    subheading: 'The Story Behind Little Sounds & Subharmonic Sessions',
    storyImage: storyLittleSounds,
    excerpt:
      'Born late one night at the Tipper & Friends Orion 2025 afters with a single thought — “I can do this” — Holden Lake built Little Sounds to bring touring-grade custom horn-loaded sound, production, and underground bass culture back home to Lafayette, Louisiana.',
    credits:
      'Built alongside Duck N’ Moose Productions, Wooksville (Frank Saputo), Farrington Enterprises, local engineers, visual artists, and the South Louisiana bass community.',
  },

  /**
   * EMAIL COLLECTION CONFIGURATION
   * ------------------------------
   * To collect emails directly into your inbox or mailing list provider:
   *  - Formspree: paste your form endpoint (e.g. "https://formspree.io/f/yourFormId")
   *  - Custom Webhook / Zapier / Make / Mailchimp proxy: paste your POST endpoint
   *
   * When `webhookUrl` is left empty (""), signups are validated and stored locally in
   * the browser (`localStorage`), with an organizer CSV export drawer built in so you
   * can test and export your collected list immediately.
   */
  emailCapture: {
    webhookUrl: '',
    eyebrow: 'DROP LIST // DIRECT SIGNAL',
    heading: 'Get First Notice on the Next Session',
    description:
      'Join the email list for early flyer drops, secret guest announcements, door deals, and upcoming Subharmonic Sessions dates around Lafayette.',
    buttonLabel: 'Join the List',
    privacyNote: 'No spam. Only new session drops, lineups, and South Louisiana sound system shows.',
  },

  socialLinks: [
    {
      label: 'Little Sounds Instagram',
      handle: '@_littlesounds',
      href: 'https://instagram.com/_littlesounds',
    },
    {
      label: 'Subharmonic Sessions IV RSVP',
      handle: 'posh.vip/e/subharmonic-sessions-iv',
      href: 'https://posh.vip/e/subharmonic-sessions-iv',
    },
  ] as SocialLink[],
};

import subharmonicLogo from '../assets/subharmonic-logo-wordmark.png';
import speakerWireframe from '../assets/speaker-rig-wireframe.png';
import littleSoundsLogo from '../assets/little-sounds-logo.png';
import duckNMooseLogo from '../assets/duck-n-moose-logo.png';
import rigPhoto1 from '../assets/rig-photo-1.webp';
import rigPhoto2 from '../assets/rig-photo-2.webp';
import storyLittleSounds from '../assets/story-little-sounds.webp';
import aboutLittleSounds from '../assets/about-little-sounds.webp';

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const siteConfig = {
  brandName: 'SUB HARMONIC SESSIONS',
  shortName: 'SUB HARMONIC',
  logoWordmark: subharmonicLogo,
  speakerWireframe,
  region: 'LAFAYETTE, LA',
  tagline: 'Sound · Production · Curated · Locally',
  subtitle:
    'Little Sounds is an independently owned production company based out of Lafayette, LA—putting on local shows with Duck N’ Moose Productions focused on quality sound and intimate atmospheres.',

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
      caption: 'The Little Sounds setup at Freetown Boom Boom Room.',
      alt: 'Little Sounds speaker stack on stage',
    },
    {
      id: 'rig-live',
      src: rigPhoto2,
      caption: 'Late night inside the room during Sub Harmonic Sessions.',
      alt: 'Sub Harmonic Sessions DJ booth and stage lighting',
    },
  ],

  originStory: {
    heading: 'Little Sounds × Duck N’ Moose',
    subheading: 'Sound · Production · Curated · Locally',
    storyImage: storyLittleSounds,
    aboutImage: aboutLittleSounds,
    excerpt:
      'Little Sounds is an independently owned production company based out of Lafayette, LA. Its sole purpose is driven by the desire for quality sound combined with intimate atmospheres—focused on creating memorable experiences through sound.',
    storyNote:
      'Started by Holden Lake after a late night at the Tipper & Friends Orion 2025 afters, and built alongside Duck N’ Moose Productions, Wooksville, Farrington Enterprises, and the Lafayette community.',
  },

  /**
   * EMAIL COLLECTION CONFIGURATION
   * Connected to the "Sub Harmonic Sessions Email List" Google Sheet via Google Apps Script Web App.
   */
  emailCapture: {
    webhookUrl:
      'https://script.google.com/macros/s/AKfycbzWf4hga4nOPAu1JhDLMYl3dZ5oAUDMOHqb3I-_s3M0LW4EPaF0XMXuugTYA2xYDwrH/exec',
    eyebrow: 'EMAIL LIST',
    heading: 'Stay in the Loop for the Next Session',
    description:
      'Drop your email to get early flyer drops, lineup announcements, and upcoming Sub Harmonic Sessions dates around Lafayette.',
    buttonLabel: 'Join the List',
    privacyNote: 'No spam — flyer announcement and two reminders only, we promise!',
  },

  socialLinks: [
    {
      label: 'Sub Harmonic Sessions Instagram',
      handle: '@subharmonicsessions',
      href: 'https://www.instagram.com/subharmonicsessions?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==',
    },
    {
      label: 'Sub Harmonic Sessions IV on Posh',
      handle: 'posh.vip/e/subharmonic-sessions-iv',
      href: 'https://posh.vip/e/subharmonic-sessions-iv',
    },
  ] as SocialLink[],
};

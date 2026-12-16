import thumbSubcybinV4 from '../assets/thumb-subcybin-v4.webp';
import cardSubcybinV4 from '../assets/card-v4-subcybin.webp';
import bioSubcybinV3 from '../assets/bio-subcybin.webp';
import bioSubcybinV1 from '../assets/bio-v1-subcybin.webp';

import thumbGzzrd from '../assets/thumb-gzzrd.webp';
import cardGzzrdV4 from '../assets/card-v4-gzzrd.webp';
import bioGzzrdV2 from '../assets/bio-v2-gzzrd.webp';

import thumbSolV4 from '../assets/thumb-sol-v4.webp';
import cardSolV4 from '../assets/card-v4-sol.webp';
import bioSolV2 from '../assets/bio-v2-sol.webp';

import type { PastSessionId } from './pastSessions';

export interface ResidentCardAsset {
  id: string;
  label: string;
  src: string;
  alt: string;
  edition: string;
  date: string;
}

export interface ResidentSessionLink {
  label: string;
  target: 'home' | PastSessionId;
}

export interface ResidentDJ {
  id: string;
  name: string;
  origin: string;
  genres: string[];
  bio: string;
  thumbImage?: string;
  thumbAlt?: string;
  cards: ResidentCardAsset[];
  sessions: ResidentSessionLink[];
  links?: {
    label: string;
    href: string;
  }[];
}

export const residentsPageCopy = {
  eyebrow: 'RESIDENT DJS // LAFAYETTE, LA',
  heading: 'Resident DJs',
  dedicationLead:
    'Sub Harmonic Sessions wouldn’t be possible without their dedication to the local Lafayette scene.',
  dedicationBody:
    'From helping put shows together behind the scenes to showing up and holding down the room night after night, Subcybin, Gzzrd, Eye10, and SoL are the backbone of what we’re building in Lafayette.',
};

export const residentDjs: ResidentDJ[] = [
  {
    id: 'subcybin',
    name: 'SUBCYBIN',
    origin: 'Lafayette, LA',
    genres: ['Deep Dubstep', '140', 'Left Field', 'Drum & Bass', 'UKG'],
    bio: 'Emerging in 2019 from Lafayette, Louisiana, SUBCYBIN (Dylan Fryoux) blends deep dubstep, 140, left field, drum & bass, and UKG around one message: “Expand consciousness through sound.”',
    thumbImage: thumbSubcybinV4,
    thumbAlt: 'Sub Harmonic Sessions resident DJ Subcybin',
    cards: [
      {
        id: 'resident-subcybin-v4',
        label: 'Session IV Card',
        src: cardSubcybinV4,
        alt: 'Sub Harmonic Sessions IV artist card for Subcybin by @magii.png',
        edition: 'SESSION IV',
        date: 'December 18, 2026',
      },
      {
        id: 'resident-subcybin-v3',
        label: 'Vol. 3 Card',
        src: bioSubcybinV3,
        alt: 'Volume 3 artist bio card for Subcybin',
        edition: 'VOLUME 3',
        date: 'November 27, 2026',
      },
      {
        id: 'resident-subcybin-v1',
        label: 'Vol. 1 Card',
        src: bioSubcybinV1,
        alt: 'Volume 1 showcase card for Subcybin',
        edition: 'VOLUME 1',
        date: 'September 4, 2026',
      },
    ],
    sessions: [
      { label: 'Vol. 1', target: 'vol-1' },
      { label: 'Vol. 3', target: 'vol-3' },
      { label: 'Vol. IV', target: 'home' },
    ],
    links: [
      { label: 'SoundCloud', href: 'https://soundcloud.com/subcybin_bass' },
      { label: 'EPK', href: 'https://epkbuilder.com/site/subcybin' },
    ],
  },
  {
    id: 'gzzrd',
    name: 'GZZRD',
    origin: 'South Louisiana',
    genres: ['Deep Dub', '140', 'Trap', 'Dubstep'],
    bio: '“The Real Bayou Boi.” Coming straight out of South Louisiana, GZZRD brings heavy trap beats, deep dub, 140, and dubstep sound design—from closing out Volume 2 at Freetown to going back-to-back with Subcybin at Session IV.',
    thumbImage: thumbGzzrd,
    thumbAlt: 'Sub Harmonic Sessions resident DJ Gzzrd',
    cards: [
      {
        id: 'resident-gzzrd-v4',
        label: 'Session IV Card',
        src: cardGzzrdV4,
        alt: 'Sub Harmonic Sessions IV artist card for Gzzrd by @magii.png',
        edition: 'SESSION IV',
        date: 'December 18, 2026',
      },
      {
        id: 'resident-gzzrd-v2',
        label: 'Vol. 2 Card',
        src: bioGzzrdV2,
        alt: 'Volume 2 notebook spotlight card for Gzzrd',
        edition: 'VOLUME 2',
        date: 'October 9, 2026',
      },
    ],
    sessions: [
      { label: 'Vol. 2', target: 'vol-2' },
      { label: 'Vol. IV', target: 'home' },
    ],
  },
  {
    id: 'eye10',
    name: 'EYE10',
    origin: 'South Louisiana',
    genres: ['Bass', 'Electronic'],
    bio: 'South Louisiana selector and Sub Harmonic Sessions resident—part of the core crew holding down the Lafayette bass community, including the Volume 3 takeover at Tsunami.',
    cards: [],
    sessions: [{ label: 'Vol. 3', target: 'vol-3' }],
  },
  {
    id: 'sol',
    name: 'SOL',
    origin: 'Lafayette, LA',
    genres: ['Downtempo', 'Experimental Bass', 'Trip-Hop', 'Tribal Bass'],
    bio: 'SoL (Sounds of Light) is a Lafayette-based DJ blending downtempo, experimental bass, and trip-hop—building sets that get people moving while leaving space for self-expression and connection.',
    thumbImage: thumbSolV4,
    thumbAlt: 'Sub Harmonic Sessions resident DJ SoL',
    cards: [
      {
        id: 'resident-sol-v4',
        label: 'Session IV Card',
        src: cardSolV4,
        alt: 'Sub Harmonic Sessions IV artist card for SoL by @magii.png',
        edition: 'SESSION IV',
        date: 'December 18, 2026',
      },
      {
        id: 'resident-sol-v2',
        label: 'Vol. 2 Card',
        src: bioSolV2,
        alt: 'Volume 2 notebook spotlight card for SoL',
        edition: 'VOLUME 2',
        date: 'October 9, 2026',
      },
    ],
    sessions: [
      { label: 'Vol. 2', target: 'vol-2' },
      { label: 'Vol. IV', target: 'home' },
    ],
  },
];

export function isResidentDj(idOrName: string): boolean {
  const normalized = idOrName.trim().toLowerCase().replace(/^v\d+-/, '');
  return residentDjs.some((dj) => dj.id === normalized || dj.name.toLowerCase() === normalized);
}

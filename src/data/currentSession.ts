import flyerVol4 from '../assets/flyer-vol4.webp';
import bioSubcybin from '../assets/bio-subcybin.webp';

export interface CurrentDJ {
  id: string;
  name: string;
  billing: 'HEADLINER' | 'DIRECT SUPPORT' | 'FEATURED' | 'SPECIAL B2B' | 'LOCAL SUPPORT';
  origin: string;
  genres: string[];
  bio: string;
  highlights?: string[];
  links?: {
    label: string;
    href: string;
  }[];
  bioCardImage?: string;
}

export const currentSession = {
  editionNumber: 'IV',
  editionLabel: 'VOLUME 04',
  title: 'Subharmonic Sessions IV',
  presentedBy: 'Little Sounds × Duck N’ Moose Productions',
  dateDisplay: 'Friday, December 18, 2026',
  dateShort: '12 / 18 / 26',
  timeDisplay: '7:30 PM – 2:00 AM CST',
  targetIso: '2026-12-18T19:30:00-06:00',
  venue: {
    name: 'The Pit',
    addressLine1: '130 N Ambassador Caffery Pkwy',
    addressLine2: 'Scott, LA 70583',
    region: 'Lafayette Metro / Acadiana',
    mapsUrl: 'https://maps.google.com/?q=130+N+Ambassador+Caffery+Pkwy+Scott+LA+70583',
  },
  admission: {
    rsvpUrl: 'https://posh.vip/e/subharmonic-sessions-iv',
    rsvpLabel: 'RSVP on Posh',
    doorNote: 'Tickets available at the door',
    tiers: [
      { label: '21+ Admission', price: '$20', detail: 'At the door with valid ID' },
      { label: '18+ Admission', price: '$25', detail: 'At the door with valid ID' },
    ],
  },
  about:
    'Little Sounds and Duck N’ Moose collaborate to bring Dublink, Yodev, Animal Drums, Gzzrd × Subcybin, Sol, and Snupi to the swamps of Lafayette. Bringing full custom sound and heavy production for Volume IV at The Pit.',
  flyer: {
    src: flyerVol4,
    alt: 'Official Subharmonic Sessions IV flyer — Dec 18, 2026 at The Pit featuring Dublink, Yodev, Animal Drums, Gzzrd x Subcybin, Sol, and Snupi',
    artistCredit: '@magii.png',
    editionTag: 'CURRENT FLYER // VOL. IV',
  },
  djs: [
    {
      id: 'dublink',
      name: 'DUBLINK',
      billing: 'HEADLINER',
      origin: 'US Underground 140',
      genres: ['Deep Dubstep', '140', 'Sound System Bass'],
      bio: 'Weighty, razor-sharp 140 dubstep producer with releases championed by Duploc, Sacred Hive, and The Dub Emporium. Known for surgical sub-bass pressure, raw percussion, and dubplates built strictly for custom rigs.',
      highlights: ['Duploc Premiere', 'Sacred Hive', 'The Dub Emporium'],
      links: [
        { label: 'Website', href: 'https://www.dublink.net/' },
        { label: 'SoundCloud', href: 'https://soundcloud.com/search?q=dublink' },
      ],
    },
    {
      id: 'yodev',
      name: 'YODEV',
      billing: 'DIRECT SUPPORT',
      origin: 'Paducah, KY',
      genres: ['Deep 140', 'Experimental Bass', 'Halftime'],
      bio: 'Mid-South underground bass producer weaving hypnotic low-end textures, intricate halftime percussion, and murky sub-frequencies. Fresh off regional festival and showcase runs across the South.',
      highlights: ['Regional Showcase Alumni', 'Deep Low-End Sound Design'],
      links: [{ label: 'SoundCloud', href: 'https://soundcloud.com/search?q=yodev' }],
    },
    {
      id: 'animal-drums',
      name: 'ANIMAL DRUMS',
      billing: 'FEATURED',
      origin: 'South Louisiana',
      genres: ['Percussive Bass', '140', 'Leftfield'],
      bio: 'High-impact rhythmic bass selector pushing primal drum grooves and heavy sub-bass architecture designed to rattle the floor from front to back at The Pit.',
      highlights: ['Sessions IV Special Addition'],
    },
    {
      id: 'gzzrd-x-subcybin',
      name: 'GZZRD × SUBCYBIN',
      billing: 'SPECIAL B2B',
      origin: 'Lafayette, LA',
      genres: ['Deep Dubstep', '140', 'DnB', 'Experimental Bass', 'UKG'],
      bio: 'A hometown back-to-back collision. Lafayette’s own SUBCYBIN (Dylan Fryoux — Headbang Society, The Widdfam, Psychocybin Recordings, The Dub Emporium) links up with GZZRD for an extended swamp-born 140 & experimental bass rinse-out.',
      highlights: ['3× Subharmonic Sessions Veteran', 'Lafayette Hometown B2B', 'The Widdfam / The Dub Emporium'],
      links: [
        { label: 'Subcybin SoundCloud', href: 'https://soundcloud.com/subcybin_bass' },
        { label: 'Subcybin EPK', href: 'https://epkbuilder.com/site/subcybin' },
      ],
      bioCardImage: bioSubcybin,
    },
    {
      id: 'sol',
      name: 'SOL',
      billing: 'LOCAL SUPPORT',
      origin: 'South Louisiana',
      genres: ['Underground Bass', 'Deep 140', 'Halftime'],
      bio: 'Acadiana underground selector dialing in moody atmospheres, rolling basslines, and deep pressure to build momentum as the room fills.',
      highlights: ['South Louisiana Bass Community'],
    },
    {
      id: 'snupi',
      name: 'SNUPI',
      billing: 'LOCAL SUPPORT',
      origin: 'South Louisiana',
      genres: ['Experimental Bass', 'Dubstep', 'Low-End'],
      bio: 'Setting the tone early for Subharmonic Sessions IV with warped low-end cuts, deep grooves, and heavy warm-up energy on the Little Sounds rig.',
      highlights: ['Sessions IV Opening Energy'],
    },
  ] as CurrentDJ[],
};

import flyerVol4 from '../assets/flyer-vol4.webp';
import flyerGiveaway from '../assets/flyer-v4-giveaway.webp';
import cardGzzrd from '../assets/card-v4-gzzrd.webp';
import cardSol from '../assets/card-v4-sol.webp';
import cardAnimalDrums from '../assets/card-v4-animal-drums.webp';
import bioSubcybin from '../assets/bio-subcybin.webp';
import thumbGzzrd from '../assets/thumb-gzzrd.webp';
import thumbSolV4 from '../assets/thumb-sol-v4.webp';
import thumbAnimalDrums from '../assets/thumb-animal-drums.webp';
import thumbSubcybin from '../assets/thumb-subcybin.webp';

export interface B2BArtistProfile {
  id: string;
  name: string;
  origin: string;
  genres: string[];
  bio: string;
  thumbImage: string;
  cardImage: string;
  cardAlt: string;
  links?: {
    label: string;
    href: string;
  }[];
}

export interface CurrentDJ {
  id: string;
  name: string;
  billing: 'HEADLINER' | 'DIRECT SUPPORT' | 'FEATURED' | 'B2B' | 'SUPPORT';
  origin: string;
  genres: string[];
  bio: string;
  thumbImage?: string;
  cardImage?: string;
  cardAlt?: string;
  b2bArtists?: B2BArtistProfile[];
  links?: {
    label: string;
    href: string;
  }[];
}

export const currentSession = {
  editionNumber: 'IV',
  editionLabel: 'SESSION IV',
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
    region: 'Lafayette / Scott, LA',
    mapsUrl: 'https://maps.google.com/?q=130+N+Ambassador+Caffery+Pkwy+Scott+LA+70583',
  },
  admission: {
    rsvpUrl: 'https://posh.vip/e/subharmonic-sessions-iv',
    rsvpLabel: 'RSVP on Posh',
    doorNote: 'Tickets at the door — RSVP on Posh for the merch giveaway',
    tiers: [
      { label: '21+ Admission', price: '$20', detail: 'At the door' },
      { label: '18+ Admission', price: '$25', detail: 'At the door' },
    ],
  },
  about:
    'Little Sounds and Duck N’ Moose collab to bring Dublink, Yodev, Animal Drums, Gzzrd × Subcybin, Sol, and Snupi to Lafayette. Bringing full production out to The Pit for Session IV.',
  flyer: {
    src: flyerVol4,
    alt: 'Official Subharmonic Sessions IV flyer — 12/18/26 at The Pit featuring Dublink, Yodev, Animal Drums, Gzzrd x Subcybin, Sol, and Snupi',
    artistCredit: '@magii.png',
    editionTag: 'CURRENT FLYER // SESSION IV',
  },
  giveaway: {
    image: flyerGiveaway,
    title: 'Posh RSVP Merch Giveaway',
    description:
      'RSVP on Posh for a chance to win a Subcybin trucker hat and a Gzzrd Carhartt pocket tee. Winner announced day of show (12/18/26).',
  },
  djs: [
    {
      id: 'dublink',
      name: 'DUBLINK',
      billing: 'HEADLINER',
      origin: 'Deep 140 / Dubstep',
      genres: ['Deep Dubstep', '140'],
      bio: 'Headlining Session IV at The Pit—deep dubstep and 140 producer with releases on Duploc, Sacred Hive, and The Dub Emporium.',
      links: [
        { label: 'dublink.net', href: 'https://www.dublink.net/' },
        { label: 'SoundCloud', href: 'https://soundcloud.com/search?q=dublink' },
      ],
    },
    {
      id: 'yodev',
      name: 'YODEV',
      billing: 'DIRECT SUPPORT',
      origin: 'Paducah, KY',
      genres: ['Deep Dubstep', '140', 'Bass'],
      bio: 'Bringing deep underground bass and 140 down from Kentucky for direct support at The Pit.',
      links: [{ label: 'SoundCloud', href: 'https://soundcloud.com/search?q=yodev' }],
    },
    {
      id: 'animal-drums',
      name: 'ANIMAL DRUMS',
      billing: 'FEATURED',
      origin: '???',
      genres: ['Dubstep'],
      bio: 'Weapon choice: Dubstep. Origin: ??? — pulling up to The Pit for Subharmonic Sessions IV.',
      thumbImage: thumbAnimalDrums,
      cardImage: cardAnimalDrums,
      cardAlt: 'Subharmonic Sessions IV artist card for Animal Drums by @magii.png',
    },
    {
      id: 'gzzrd-x-subcybin',
      name: 'GZZRD × SUBCYBIN',
      billing: 'B2B',
      origin: 'Baton Rouge & Lafayette, LA',
      genres: ['Deep Dub', '140', 'Trap', 'DnB', 'Experimental Bass', 'UKG'],
      bio: 'Back-to-back set from Baton Rouge’s Gzzrd and Lafayette’s Subcybin.',
      b2bArtists: [
        {
          id: 'gzzrd',
          name: 'GZZRD',
          origin: 'Baton Rouge, LA',
          genres: ['Deep Dub', '140', 'Trap'],
          bio: 'Baton Rouge producer and DJ bringing Deep Dub, 140, and Trap. Returning to Subharmonic Sessions after closing out both Volume 1 and Volume 2 at Freetown Boom Boom Room.',
          thumbImage: thumbGzzrd,
          cardImage: cardGzzrd,
          cardAlt: 'Subharmonic Sessions IV artist card for Gzzrd by @magii.png',
        },
        {
          id: 'subcybin',
          name: 'SUBCYBIN',
          origin: 'Lafayette, LA',
          genres: ['Deep Dubstep', '140', 'DnB', 'Experimental Bass', 'UKG'],
          bio: 'Emerging in 2019 from Lafayette, Louisiana, SUBCYBIN (Dylan Fryoux) blends deep dubstep, 140, drum & bass, experimental bass, and UKG around one message: “Expand consciousness through sound.”',
          thumbImage: thumbSubcybin,
          cardImage: bioSubcybin,
          cardAlt: 'Subharmonic Sessions artist bio card for Subcybin',
          links: [
            { label: 'SoundCloud', href: 'https://soundcloud.com/subcybin_bass' },
            { label: 'EPK', href: 'https://epkbuilder.com/site/subcybin' },
          ],
        },
      ],
    },
    {
      id: 'sol',
      name: 'SOL',
      billing: 'SUPPORT',
      origin: 'Lafayette, LA',
      genres: ['Downtempo', 'Triphop'],
      bio: '“Sounds of Light” — Lafayette selector bringing downtempo and triphop vibes back after opening Volume 2.',
      thumbImage: thumbSolV4,
      cardImage: cardSol,
      cardAlt: 'Subharmonic Sessions IV artist card for SoL by @magii.png',
    },
    {
      id: 'snupi',
      name: 'SNUPI',
      billing: 'SUPPORT',
      origin: 'Louisiana',
      genres: ['Bass', 'Electronic'],
      bio: 'Rounding out the Subharmonic Sessions IV lineup at The Pit.',
    },
  ] as CurrentDJ[],
};

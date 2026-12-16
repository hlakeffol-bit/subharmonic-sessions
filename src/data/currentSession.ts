import flyerVol4 from '../assets/flyer-vol4.webp';
import flyerGiveaway from '../assets/flyer-v4-giveaway.webp';
import cardDublink from '../assets/card-v4-dublink.webp';
import cardYodev from '../assets/card-v4-yodev.webp';
import cardAnimalDrums from '../assets/card-v4-animal-drums.webp';
import cardGzzrd from '../assets/card-v4-gzzrd.webp';
import cardSubcybinV4 from '../assets/card-v4-subcybin.webp';
import cardSol from '../assets/card-v4-sol.webp';
import cardSnupi from '../assets/card-v4-snupi.webp';

import thumbDublink from '../assets/thumb-dublink.webp';
import thumbYodev from '../assets/thumb-yodev.webp';
import thumbAnimalDrums from '../assets/thumb-animal-drums.webp';
import thumbGzzrd from '../assets/thumb-gzzrd.webp';
import thumbSubcybinV4 from '../assets/thumb-subcybin-v4.webp';
import thumbSolV4 from '../assets/thumb-sol-v4.webp';
import thumbSnupi from '../assets/thumb-snupi.webp';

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
  title: 'Sub Harmonic Sessions IV',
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
    alt: 'Official Sub Harmonic Sessions IV flyer — 12/18/26 at The Pit featuring Dublink, Yodev, Animal Drums, Gzzrd x Subcybin, Sol, and Snupi',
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
      origin: 'The Depths',
      genres: ['Deep Dubstep', '140'],
      bio: 'Headlining Session IV at The Pit—deep dubstep and 140 producer with releases on Duploc, Sacred Hive, and The Dub Emporium.',
      thumbImage: thumbDublink,
      cardImage: cardDublink,
      cardAlt: 'Sub Harmonic Sessions IV artist card for Dublink by @magii.png',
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
      genres: ['Deepbass', '140', 'Dubstep'],
      bio: 'Bringing deepbass, 140, and dubstep down from Paducah, Kentucky for direct support at The Pit.',
      thumbImage: thumbYodev,
      cardImage: cardYodev,
      cardAlt: 'Sub Harmonic Sessions IV artist card for Yodev by @magii.png',
      links: [{ label: 'SoundCloud', href: 'https://soundcloud.com/search?q=yodev' }],
    },
    {
      id: 'animal-drums',
      name: 'ANIMAL DRUMS',
      billing: 'FEATURED',
      origin: '???',
      genres: ['Dubstep'],
      bio: 'Weapon choice: Dubstep. Origin: ??? — pulling up to The Pit for Sub Harmonic Sessions IV.',
      thumbImage: thumbAnimalDrums,
      cardImage: cardAnimalDrums,
      cardAlt: 'Sub Harmonic Sessions IV artist card for Animal Drums by @magii.png',
    },
    {
      id: 'gzzrd-x-subcybin',
      name: 'GZZRD × SUBCYBIN',
      billing: 'FEATURED',
      origin: 'Baton Rouge & New Orleans, LA',
      genres: ['Deep Dub', '140', 'Trap', 'Left Field', 'Deep Dubstep'],
      bio: 'Back-to-back set from Baton Rouge’s Gzzrd and Subcybin.',
      b2bArtists: [
        {
          id: 'gzzrd',
          name: 'GZZRD',
          origin: 'Baton Rouge, LA',
          genres: ['Deep Dub', '140', 'Trap'],
          bio: 'Baton Rouge producer and DJ bringing Deep Dub, 140, and Trap. Returning to Sub Harmonic Sessions after closing out Volume 2 at Freetown Boom Boom Room.',
          thumbImage: thumbGzzrd,
          cardImage: cardGzzrd,
          cardAlt: 'Sub Harmonic Sessions IV artist card for Gzzrd by @magii.png',
        },
        {
          id: 'subcybin',
          name: 'SUBCYBIN',
          origin: 'New Orleans / Lafayette, LA',
          genres: ['Left Field', 'Deep Dubstep', '140', 'DnB', 'UKG'],
          bio: 'Emerging in 2019 from Lafayette, Louisiana, SUBCYBIN (Dylan Fryoux) blends left field, deep dubstep, 140, drum & bass, and UKG around one message: “Expand consciousness through sound.”',
          thumbImage: thumbSubcybinV4,
          cardImage: cardSubcybinV4,
          cardAlt: 'Sub Harmonic Sessions IV artist card for Subcybin by @magii.png',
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
      billing: 'FEATURED',
      origin: 'Lafayette, LA',
      genres: ['Downtempo', 'Triphop', 'Tribal Bass'],
      bio: '“Sounds of Light” — Lafayette selector bringing downtempo and triphop vibes back after opening Volume 2.',
      thumbImage: thumbSolV4,
      cardImage: cardSol,
      cardAlt: 'Sub Harmonic Sessions IV artist card for SoL by @magii.png',
    },
    {
      id: 'snupi',
      name: 'SNUPI',
      billing: 'FEATURED',
      origin: 'New Orleans, LA',
      genres: ['Dubstep', 'Experimental Bass', 'UKG'],
      bio: 'New Orleans selector bringing dubstep, experimental bass, and UKG to The Pit for Sub Harmonic Sessions IV.',
      thumbImage: thumbSnupi,
      cardImage: cardSnupi,
      cardAlt: 'Sub Harmonic Sessions IV artist card for Snupi by @magii.png',
    },
  ] as CurrentDJ[],
};

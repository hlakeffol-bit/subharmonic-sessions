import bioSouljunk from '../assets/bio-souljunk.webp';
import bioHollyJean from '../assets/bio-holly-jean.webp';
import bioToro from '../assets/bio-toro.webp';
import bioSubcybin from '../assets/bio-subcybin.webp';
import bioChillyNelson from '../assets/bio-v1-chilly-nelson.webp';
import bioMc1r from '../assets/bio-v1-mc1r.webp';
import bioTrippinSax from '../assets/bio-v2-trippin-sax.webp';
import bioDiskade from '../assets/bio-v2-diskade.webp';
import bioSolV2 from '../assets/bio-v2-sol.webp';
import cardGzzrd from '../assets/card-v4-gzzrd.webp';

import thumbSouljunk from '../assets/thumb-souljunk.webp';
import thumbHollyJean from '../assets/thumb-holly-jean.webp';
import thumbToro from '../assets/thumb-toro.webp';
import thumbSubcybin from '../assets/thumb-subcybin.webp';
import thumbChillyNelson from '../assets/thumb-chilly-nelson.webp';
import thumbMc1r from '../assets/thumb-mc1r.webp';
import thumbTrippinSax from '../assets/thumb-trippin-sax.webp';
import thumbDiskade from '../assets/thumb-diskade.webp';
import thumbSolV2 from '../assets/thumb-sol-v2.webp';
import thumbGzzrd from '../assets/thumb-gzzrd.webp';

export type SessionVolume = 'Vol. 1' | 'Vol. 2' | 'Vol. 3' | 'Vol. 4';

export interface PreviousArtist {
  id: string;
  name: string;
  editions: SessionVolume[];
  role: string;
  origin: string;
  genres: string[];
  venuePlayed: string;
  datePlayed: string;
  setSlot?: string;
  bio: string;
  thumbImage?: string;
  bioCardImage?: string;
  bioCardAlt?: string;
  links?: {
    label: string;
    href: string;
  }[];
}

export const previousArtists: PreviousArtist[] = [
  // VOLUME 3 — Tsunami (Nov 27, 2026)
  {
    id: 'souljunk',
    name: 'SOULJUNK',
    editions: ['Vol. 3'],
    role: 'Volume 3 Headliner',
    origin: 'Nashville, TN',
    genres: ['Drum & Bass'],
    venuePlayed: 'Tsunami • Lafayette, LA',
    datePlayed: 'November 27, 2026',
    bio: 'Nate Frazier, a Drum and Bass DJ and producer based in Nashville, Tennessee, has been holding down his craft for over a decade. Since releasing his own music in 2023, he has co-headlined The First Strike Tour, had tracks featured during NBA, NHL, and NFL games, and performed at festivals across the US.',
    thumbImage: thumbSouljunk,
    bioCardImage: bioSouljunk,
    bioCardAlt: 'Subharmonic Sessions Volume 3 artist bio card for Souljunk',
    links: [{ label: 'SoundCloud', href: 'https://soundcloud.com/search?q=souljunk%20dnb' }],
  },
  {
    id: 'subcybin',
    name: 'SUBCYBIN',
    editions: ['Vol. 1', 'Vol. 3', 'Vol. 4'],
    role: 'Multi-Session Alumni',
    origin: 'Lafayette, LA',
    genres: ['Deep Dubstep', '140', 'Drum & Bass', 'Experimental Bass', 'UKG'],
    venuePlayed: 'Freetown Boom Boom Room, Tsunami & The Pit',
    datePlayed: 'Sept 4, Nov 27 & Dec 18, 2026',
    setSlot: '11:00 PM – 12:00 AM (Vol. 1)',
    bio: 'Emerging in 2019 from Lafayette, Louisiana, SUBCYBIN blends deep dubstep, 140, drum & bass, experimental bass, and UKG into a genre-defying sound. Founded by Dylan Fryoux around one message: “Expand consciousness through sound.”',
    thumbImage: thumbSubcybin,
    bioCardImage: bioSubcybin,
    bioCardAlt: 'Subharmonic Sessions artist bio card for Subcybin',
    links: [
      { label: 'SoundCloud', href: 'https://soundcloud.com/subcybin_bass' },
      { label: 'EPK', href: 'https://epkbuilder.com/site/subcybin' },
    ],
  },
  {
    id: 'holly-jean',
    name: 'HOLLY JEAN',
    editions: ['Vol. 3'],
    role: 'Volume 3',
    origin: 'Louisiana',
    genres: ['House', 'Techno', 'Electro'],
    venuePlayed: 'Tsunami • Lafayette, LA',
    datePlayed: 'November 27, 2026',
    bio: 'Holly Jean is a house, techno, and electro-based DJ focused on bringing good vibes and high energy to the dance floor—music that makes you want to move and inspires you to let loose.',
    thumbImage: thumbHollyJean,
    bioCardImage: bioHollyJean,
    bioCardAlt: 'Subharmonic Sessions Volume 3 artist bio card for Holly Jean',
  },
  {
    id: 'toro',
    name: 'TORO',
    editions: ['Vol. 3'],
    role: 'Volume 3',
    origin: 'Honduras / Louisiana',
    genres: ['Hip Hop', 'House', 'Dubstep'],
    venuePlayed: 'Tsunami • Lafayette, LA',
    datePlayed: 'November 27, 2026',
    bio: 'Deep bass, uncontrollable groove, and a beat that won’t stop. Born on the beaches of Honduras, Toro brings a distinct style blending influences from hip hop, house, and dubstep.',
    thumbImage: thumbToro,
    bioCardImage: bioToro,
    bioCardAlt: 'Subharmonic Sessions Volume 3 artist bio card for Toro',
  },
  {
    id: 'eye10',
    name: 'EYE10',
    editions: ['Vol. 3'],
    role: 'Volume 3',
    origin: 'South Louisiana',
    genres: ['Bass', 'Electronic'],
    venuePlayed: 'Tsunami • Lafayette, LA',
    datePlayed: 'November 27, 2026',
    bio: 'Featured on the Volume 3 lineup at Tsunami in downtown Lafayette alongside Souljunk, Subcybin, Holly Jean, and Toro.',
  },

  // VOLUME 2 — Freetown Boom Boom Room (Oct 9, 2026)
  {
    id: 'trippin-sax',
    name: 'TRIPPIN SAX',
    editions: ['Vol. 2'],
    role: 'Volume 2 Headliner',
    origin: 'Louisiana',
    genres: ['Live Sax', 'Bass', 'Electronic'],
    venuePlayed: 'Freetown Boom Boom Room • Lafayette, LA',
    datePlayed: 'October 9, 2026',
    setSlot: '12:00 AM – 1:00 AM',
    bio: 'Headlined Subharmonic Sessions Volume 2 at Freetown Boom Boom Room in the midnight slot.',
    thumbImage: thumbTrippinSax,
    bioCardImage: bioTrippinSax,
    bioCardAlt: 'Subharmonic Sessions Volume 2 spotlight card for Trippin Sax',
  },
  {
    id: 'gzzrd',
    name: 'GZZRD',
    editions: ['Vol. 1', 'Vol. 2', 'Vol. 4'],
    role: 'Multi-Session Alumni',
    origin: 'Baton Rouge, LA',
    genres: ['Deep Dub', '140', 'Trap'],
    venuePlayed: 'Freetown Boom Boom Room & The Pit',
    datePlayed: 'Sept 4, Oct 9 & Dec 18, 2026',
    setSlot: '1:00 AM – 2:00 AM (Vol. 1 & Vol. 2)',
    bio: 'Baton Rouge producer & DJ bringing Deep Dub, 140, and Trap. Closed out both Volume 1 and Volume 2 at Freetown Boom Boom Room before returning b2b with Subcybin for Session IV.',
    thumbImage: thumbGzzrd,
    bioCardImage: cardGzzrd,
    bioCardAlt: 'Subharmonic Sessions artist card for Gzzrd',
  },
  {
    id: 'd-pad',
    name: 'D.PAD',
    editions: ['Vol. 2'],
    role: 'Volume 2',
    origin: 'Louisiana',
    genres: ['Bass', 'Electronic'],
    venuePlayed: 'Freetown Boom Boom Room • Lafayette, LA',
    datePlayed: 'October 9, 2026',
    setSlot: '11:00 PM – 12:00 AM',
    bio: 'Played the 11 PM direct-support slot ahead of Trippin Sax at Subharmonic Sessions Volume 2.',
  },
  {
    id: 'diskade',
    name: 'DISKADE',
    editions: ['Vol. 2'],
    role: 'Volume 2',
    origin: 'Louisiana',
    genres: ['Bass', 'Electronic'],
    venuePlayed: 'Freetown Boom Boom Room • Lafayette, LA',
    datePlayed: 'October 9, 2026',
    setSlot: '10:00 PM – 11:00 PM',
    bio: 'Held down the 10 PM slot at Freetown Boom Boom Room for Subharmonic Sessions Volume 2.',
    thumbImage: thumbDiskade,
    bioCardImage: bioDiskade,
    bioCardAlt: 'Subharmonic Sessions Volume 2 spotlight card for Diskade',
  },
  {
    id: 'bash',
    name: 'BA$H',
    editions: ['Vol. 2'],
    role: 'Volume 2',
    origin: 'Louisiana',
    genres: ['Bass', 'Electronic'],
    venuePlayed: 'Freetown Boom Boom Room • Lafayette, LA',
    datePlayed: 'October 9, 2026',
    setSlot: '9:00 PM – 10:00 PM',
    bio: 'Played the 9 PM set at Freetown Boom Boom Room for Subharmonic Sessions Volume 2.',
  },
  {
    id: 'sol-alumni',
    name: 'SOL',
    editions: ['Vol. 2', 'Vol. 4'],
    role: 'Vol. 2 & Vol. 4',
    origin: 'Lafayette, LA',
    genres: ['Downtempo', 'Triphop'],
    venuePlayed: 'Freetown Boom Boom Room & The Pit',
    datePlayed: 'Oct 9 & Dec 18, 2026',
    setSlot: '8:00 PM – 9:00 PM (Vol. 2)',
    bio: '“Sounds of Light” — music, community, healing, and self-expression. Opened Volume 2 at Freetown Boom Boom Room and returns for Session IV at The Pit.',
    thumbImage: thumbSolV2,
    bioCardImage: bioSolV2,
    bioCardAlt: 'Subharmonic Sessions Volume 2 spotlight card for SoL',
  },

  // VOLUME 1 — Freetown Boom Boom Room (Sept 4, 2026)
  {
    id: 'tree-gaud',
    name: 'TREE GAUD',
    editions: ['Vol. 1'],
    role: 'Volume 1 Special Guest',
    origin: 'Gulf Coast',
    genres: ['Deep Dubstep', '140', 'Bass'],
    venuePlayed: 'Freetown Boom Boom Room • Lafayette, LA',
    datePlayed: 'September 4, 2026',
    setSlot: '12:00 AM – 1:00 AM',
    bio: 'Headline midnight slot for the very first Subharmonic Sessions at Freetown Boom Boom Room.',
  },
  {
    id: 'chilly-nelson',
    name: 'CHILLY NELSON',
    editions: ['Vol. 1'],
    role: 'Volume 1',
    origin: 'Gulf Coast / Lafayette, LA',
    genres: ['Underground House', 'Disco', 'Techno', 'Open Format'],
    venuePlayed: 'Freetown Boom Boom Room • Lafayette, LA',
    datePlayed: 'September 4, 2026',
    setSlot: '9:00 PM – 10:00 PM',
    bio: 'Since 2011, Chilly Nelson has built a reputation as a dedicated selector across the Gulf Coast spanning underground house, classic disco, and raw techno—and co-curates the monthly showcase My House Is Your House.',
    thumbImage: thumbChillyNelson,
    bioCardImage: bioChillyNelson,
    bioCardAlt: 'Subharmonic Sessions Volume 1 artist bio card for Chilly Nelson',
  },
  {
    id: 'mc1r',
    name: 'MC1R',
    editions: ['Vol. 1'],
    role: 'Volume 1',
    origin: 'Louisiana',
    genres: ['House', 'DnB', '140 Dub', 'Downtempo', 'Techno'],
    venuePlayed: 'Freetown Boom Boom Room • Lafayette, LA',
    datePlayed: 'September 4, 2026',
    setSlot: '10:00 PM – 11:00 PM',
    bio: 'Coming from a classical background performing cello and piano in orchestras and concert halls, MC1R blends classical instrumentation with bass music across House, DnB, 140, Downtempo, and Techno.',
    thumbImage: thumbMc1r,
    bioCardImage: bioMc1r,
    bioCardAlt: 'Subharmonic Sessions Volume 1 artist bio card for MC1R',
  },
];

export const archiveSessionNotes = [
  {
    edition: 'Vol. 3',
    date: 'November 27, 2026',
    venue: 'Tsunami • 412 Jefferson St, Lafayette',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Wooksville',
  },
  {
    edition: 'Vol. 2',
    date: 'October 9, 2026',
    venue: 'Freetown Boom Boom Room • 300 McKinley St, Lafayette',
    presenters: 'Little Sounds × Duck N’ Moose Productions',
  },
  {
    edition: 'Vol. 1',
    date: 'September 4, 2026',
    venue: 'Freetown Boom Boom Room • 300 McKinley St, Lafayette',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Farrington Enterprises',
  },
];

import flyerVol3 from '../assets/flyer-vol3.webp';
import flyerVol2 from '../assets/flyer-vol2.webp';
import flyerVol1 from '../assets/flyer-vol1.webp';
import emblemVol3 from '../assets/emblem-vol3.webp';
import flyerShowcase from '../assets/flyer-showcase.webp';

// Vol. 3 Artist Cards & Headshots
import bioSouljunk from '../assets/bio-souljunk.webp';
import bioSubcybinV3 from '../assets/bio-subcybin.webp';
import bioHollyJean from '../assets/bio-holly-jean.webp';
import bioToro from '../assets/bio-toro.webp';
import thumbSouljunk from '../assets/thumb-souljunk.webp';
import thumbSubcybinV3 from '../assets/thumb-subcybin.webp';
import thumbHollyJean from '../assets/thumb-holly-jean.webp';
import thumbToro from '../assets/thumb-toro.webp';

// Vol. 2 Notebook Artist Cards & Headshots
import bioTrippinSax from '../assets/bio-v2-trippin-sax.webp';
import bioDiskade from '../assets/bio-v2-diskade.webp';
import bioSolV2 from '../assets/bio-v2-sol.webp';
import thumbTrippinSax from '../assets/thumb-trippin-sax.webp';
import thumbDiskade from '../assets/thumb-diskade.webp';
import thumbSolV2 from '../assets/thumb-sol-v2.webp';

// Vol. 1 B&W Artist Cards & Headshots
import bioChillyNelson from '../assets/bio-v1-chilly-nelson.webp';
import bioMc1r from '../assets/bio-v1-mc1r.webp';
import bioSubcybinV1 from '../assets/bio-v1-subcybin.webp';
import thumbChillyNelson from '../assets/thumb-chilly-nelson.webp';
import thumbMc1r from '../assets/thumb-mc1r.webp';
import thumbSubcybinV1 from '../assets/thumb-v1-subcybin.webp';

export type PastSessionId = 'vol-3' | 'vol-2' | 'vol-1';

export interface SessionArtist {
  id: string;
  name: string;
  role: string;
  setSlot?: string;
  origin: string;
  genres: string[];
  bio: string;
  thumbImage?: string;
  cardImage?: string;
  cardAlt?: string;
  links?: {
    label: string;
    href: string;
  }[];
}

export interface PastSession {
  id: PastSessionId;
  themeClass: 'session-theme-vol3' | 'session-theme-vol2' | 'session-theme-vol1';
  tabLabel: string;
  shortLabel: string;
  editionNumber: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  presenters: string;
  summary: string;
  flyer: {
    image: string;
    alt: string;
    caption: string;
  };
  extras?: {
    id: string;
    title: string;
    image: string;
    alt: string;
  }[];
  artists: SessionArtist[];
}

export const pastSessions: PastSession[] = [
  {
    id: 'vol-3',
    themeClass: 'session-theme-vol3',
    tabLabel: 'Vol. 3 — Tsunami',
    shortLabel: 'VOLUME 3',
    editionNumber: '03',
    title: 'Subharmonic Sessions Volume 3',
    date: 'November 27, 2026',
    time: '10:00 PM – 2:00 AM',
    venue: 'Tsunami',
    address: '412 Jefferson St., Lafayette, LA 70501',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Wooksville',
    summary:
      'Downtown Lafayette takeover on Jefferson Street headlined by Nashville DnB producer Souljunk with Subcybin, Eye10, Holly Jean, and Toro.',
    flyer: {
      image: flyerVol3,
      alt: 'Subharmonic Sessions Volume 3 official flyer at Tsunami in Lafayette, LA',
      caption: 'Volume 3 Official Flyer — Tsunami (Nov 27, 2026)',
    },
    extras: [
      {
        id: 'vol-3-emblem',
        title: 'Volume 3 Seal',
        image: emblemVol3,
        alt: 'Subharmonic Sessions Volume 3 circular emblem',
      },
    ],
    artists: [
      {
        id: 'v3-souljunk',
        name: 'SOULJUNK',
        role: 'Headliner',
        origin: 'Nashville, TN',
        genres: ['Drum & Bass'],
        bio: 'Nate Frazier, a Drum and Bass DJ and producer based in Nashville, Tennessee, has been holding down his craft for over a decade. Since releasing his own music in 2023, he has co-headlined The First Strike Tour, had tracks featured during NBA, NHL, and NFL games, and performed at festivals across the US.',
        thumbImage: thumbSouljunk,
        cardImage: bioSouljunk,
        cardAlt: 'Volume 3 artist bio flyer for Souljunk',
        links: [{ label: 'SoundCloud', href: 'https://soundcloud.com/search?q=souljunk%20dnb' }],
      },
      {
        id: 'v3-subcybin',
        name: 'SUBCYBIN',
        role: 'Featured',
        origin: 'Lafayette, LA',
        genres: ['Deep Dubstep', '140', 'Drum & Bass', 'Experimental Bass', 'UKG'],
        bio: 'Emerging in 2019 from Lafayette, Louisiana, SUBCYBIN blends deep dubstep, 140, drum & bass, experimental bass, and UKG into a genre-defying sound. Founded by Dylan Fryoux around one message: “Expand consciousness through sound.”',
        thumbImage: thumbSubcybinV3,
        cardImage: bioSubcybinV3,
        cardAlt: 'Volume 3 artist bio flyer for Subcybin',
        links: [
          { label: 'SoundCloud', href: 'https://soundcloud.com/subcybin_bass' },
          { label: 'EPK', href: 'https://epkbuilder.com/site/subcybin' },
        ],
      },
      {
        id: 'v3-holly-jean',
        name: 'HOLLY JEAN',
        role: 'Featured',
        origin: 'Louisiana',
        genres: ['House', 'Techno', 'Electro'],
        bio: 'Holly Jean is a house, techno, and electro-based DJ focused on bringing good vibes and high energy to the dance floor—music that makes you want to move and inspires you to let loose.',
        thumbImage: thumbHollyJean,
        cardImage: bioHollyJean,
        cardAlt: 'Volume 3 artist bio flyer for Holly Jean',
      },
      {
        id: 'v3-toro',
        name: 'TORO',
        role: 'Featured',
        origin: 'Honduras / Louisiana',
        genres: ['Hip Hop', 'House', 'Dubstep'],
        bio: 'Deep bass, uncontrollable groove, and a beat that won’t stop. Born on the beaches of Honduras, Toro brings a distinct style blending influences from hip hop, house, and dubstep.',
        thumbImage: thumbToro,
        cardImage: bioToro,
        cardAlt: 'Volume 3 artist bio flyer for Toro',
      },
      {
        id: 'v3-eye10',
        name: 'EYE10',
        role: 'Featured',
        origin: 'South Louisiana',
        genres: ['Bass', 'Electronic'],
        bio: 'Featured on the Volume 3 lineup at Tsunami in downtown Lafayette alongside Souljunk, Subcybin, Holly Jean, and Toro.',
      },
    ],
  },
  {
    id: 'vol-2',
    themeClass: 'session-theme-vol2',
    tabLabel: 'Vol. 2 — Freetown',
    shortLabel: 'VOLUME 2',
    editionNumber: '02',
    title: 'Subharmonic Sessions Volume 2',
    date: 'October 9, 2026',
    time: '8:00 PM – 2:00 AM',
    venue: 'Freetown Boom Boom Room',
    address: '300 McKinley St., Lafayette, LA 70501',
    presenters: 'Little Sounds × Duck N’ Moose Productions',
    summary:
      'Back at Freetown Boom Boom Room for Volume 2—six straight hours from SoL at 8 PM through Trippin Sax at midnight and Gzzrd closing out at 1 AM.',
    flyer: {
      image: flyerVol2,
      alt: 'Subharmonic Sessions Volume 2 notebook set times flyer for Oct 9 at Freetown Boom Boom Room',
      caption: 'Volume 2 Set Times Flyer — Freetown Boom Boom Room (Oct 9, 2026)',
    },
    artists: [
      {
        id: 'v2-gzzrd',
        name: 'GZZRD',
        role: 'Closing Set',
        setSlot: '1:00 AM – 2:00 AM',
        origin: 'Baton Rouge, LA',
        genres: ['Deep Dub', '140', 'Trap'],
        bio: 'Baton Rouge producer & DJ who closed out Subharmonic Sessions Volume 2 in the 1 AM slot at Freetown Boom Boom Room.',
      },
      {
        id: 'v2-trippin-sax',
        name: 'TRIPPIN SAX',
        role: 'Headliner',
        setSlot: '12:00 AM – 1:00 AM',
        origin: 'Louisiana',
        genres: ['Live Sax', 'Bass', 'Electronic'],
        bio: 'Headlined Subharmonic Sessions Volume 2 in the midnight slot at Freetown Boom Boom Room.',
        thumbImage: thumbTrippinSax,
        cardImage: bioTrippinSax,
        cardAlt: 'Volume 2 notebook spotlight card for Trippin Sax',
      },
      {
        id: 'v2-d-pad',
        name: 'D.PAD',
        role: 'Direct Support',
        setSlot: '11:00 PM – 12:00 AM',
        origin: 'Louisiana',
        genres: ['Bass', 'Electronic'],
        bio: 'Held down the 11 PM direct support slot right ahead of Trippin Sax for Volume 2.',
      },
      {
        id: 'v2-diskade',
        name: 'DISKADE',
        role: 'Support',
        setSlot: '10:00 PM – 11:00 PM',
        origin: 'Louisiana',
        genres: ['Bass', 'Electronic'],
        bio: 'Played the 10 PM slot at Freetown Boom Boom Room for Subharmonic Sessions Volume 2.',
        thumbImage: thumbDiskade,
        cardImage: bioDiskade,
        cardAlt: 'Volume 2 notebook spotlight card for Diskade',
      },
      {
        id: 'v2-bash',
        name: 'BA$H',
        role: 'Support',
        setSlot: '9:00 PM – 10:00 PM',
        origin: 'Louisiana',
        genres: ['Bass', 'Electronic'],
        bio: 'Took the 9 PM set at Freetown Boom Boom Room for Subharmonic Sessions Volume 2.',
      },
      {
        id: 'v2-sol',
        name: 'SOL',
        role: 'Opening Set',
        setSlot: '8:00 PM – 9:00 PM',
        origin: 'Lafayette, LA',
        genres: ['Downtempo', 'Triphop'],
        bio: '“Sounds of Light” — bass, people, places, better days. Opened the night at 8 PM for Volume 2.',
        thumbImage: thumbSolV2,
        cardImage: bioSolV2,
        cardAlt: 'Volume 2 notebook spotlight card for SoL',
      },
    ],
  },
  {
    id: 'vol-1',
    themeClass: 'session-theme-vol1',
    tabLabel: 'Vol. 1 — Freetown',
    shortLabel: 'VOLUME 1',
    editionNumber: '01',
    title: 'Subharmonic Sessions Volume 1',
    date: 'September 4, 2026',
    time: '8:00 PM – 2:00 AM',
    venue: 'Freetown Boom Boom Room',
    address: '300 McKinley St., Lafayette, LA 70501',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Farrington Enterprises',
    summary:
      'The very first Subharmonic Sessions at Freetown Boom Boom Room—kicking off the series with Chilly Nelson, MC1R, Subcybin, Tree Gaud (Special Guest), and OhNoItsDoug.',
    flyer: {
      image: flyerVol1,
      alt: 'Subharmonic Sessions Volume 1 original flyer for Sept 4 at Freetown Boom Boom Room featuring Chilly Nelson, MC1R, Subcybin, Special Guest, and OhNoItsDoug',
      caption: 'Volume 1 Official Flyer — Freetown Boom Boom Room (Sept 4, 2026)',
    },
    extras: [
      {
        id: 'vol-1-showcase',
        title: 'Little Sounds Showcase',
        image: flyerShowcase,
        alt: 'Subharmonic Sessions Sound System Showcase graphic',
      },
    ],
    artists: [
      {
        id: 'v1-chilly-nelson',
        name: 'CHILLY NELSON',
        role: 'Opening Set',
        setSlot: '9:00 PM – 10:00 PM',
        origin: 'Gulf Coast / Lafayette, LA',
        genres: ['Underground House', 'Disco', 'Techno', 'Open Format'],
        bio: 'Since 2011, Chilly Nelson has built a reputation as a dedicated selector across the Gulf Coast spanning underground house, classic disco, and raw techno—and co-curates the monthly showcase My House Is Your House.',
        thumbImage: thumbChillyNelson,
        cardImage: bioChillyNelson,
        cardAlt: 'Volume 1 artist showcase bio card for Chilly Nelson',
      },
      {
        id: 'v1-mc1r',
        name: 'MC1R',
        role: 'Support',
        setSlot: '10:00 PM – 11:00 PM',
        origin: 'Louisiana',
        genres: ['House', 'DnB', '140 Dub', 'Downtempo', 'Techno'],
        bio: 'Coming from a classical background performing cello and piano in orchestras and concert halls, MC1R blends classical instrumentation with bass music across House, DnB, 140, Downtempo, and Techno.',
        thumbImage: thumbMc1r,
        cardImage: bioMc1r,
        cardAlt: 'Volume 1 artist showcase bio card for MC1R',
      },
      {
        id: 'v1-subcybin',
        name: 'SUBCYBIN',
        role: 'Direct Support',
        setSlot: '11:00 PM – 12:00 AM',
        origin: 'Lafayette, LA',
        genres: ['Deep Dubstep', '140', 'Drum & Bass', 'Experimental Bass', 'UKG'],
        bio: 'Emerging in 2019 from Lafayette, Louisiana, SUBCYBIN blends deep dubstep, 140, drum & bass, experimental bass, and UKG into a genre-defying sound. Founded by Dylan Fryoux around one message: “Expand consciousness through sound.”',
        thumbImage: thumbSubcybinV1,
        cardImage: bioSubcybinV1,
        cardAlt: 'Volume 1 artist showcase bio card for Subcybin',
        links: [
          { label: 'SoundCloud', href: 'https://soundcloud.com/subcybin_bass' },
          { label: 'EPK', href: 'https://epkbuilder.com/site/subcybin' },
        ],
      },
      {
        id: 'v1-tree-gaud',
        name: 'TREE GAUD',
        role: 'Special Guest',
        setSlot: '12:00 AM – 1:00 AM',
        origin: 'Gulf Coast',
        genres: ['Deep Dubstep', '140', 'Bass'],
        bio: 'Surprise Special Guest for the midnight slot at the very first Subharmonic Sessions at Freetown Boom Boom Room.',
      },
      {
        id: 'v1-ohnoitsdoug',
        name: 'OHNOITSDOUG',
        role: 'Closing Set',
        setSlot: '1:00 AM – 2:00 AM',
        origin: 'Louisiana',
        genres: ['Bass', 'Dubstep', 'Electronic'],
        bio: 'Closed out the inaugural Subharmonic Sessions in the 1–2 AM slot at Freetown Boom Boom Room.',
      },
    ],
  },
];

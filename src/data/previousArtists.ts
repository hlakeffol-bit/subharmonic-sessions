import bioSouljunk from '../assets/bio-souljunk.webp';
import bioHollyJean from '../assets/bio-holly-jean.webp';
import bioToro from '../assets/bio-toro.webp';
import bioSubcybin from '../assets/bio-subcybin.webp';

export interface PreviousArtist {
  id: string;
  name: string;
  editions: ('Vol. 2' | 'Vol. 3' | 'Vol. 4')[];
  role: string;
  origin: string;
  genres: string[];
  venuePlayed: string;
  datePlayed: string;
  setSlot?: string;
  bio: string;
  bioCardImage?: string;
  bioCardAlt?: string;
  links?: {
    label: string;
    href: string;
  }[];
}

export const previousArtists: PreviousArtist[] = [
  {
    id: 'souljunk',
    name: 'SOULJUNK',
    editions: ['Vol. 3'],
    role: 'Volume 3 Headliner',
    origin: 'Nashville, TN',
    genres: ['Drum & Bass', 'Neuro / Rollers'],
    venuePlayed: 'Tsunami • Lafayette, LA',
    datePlayed: 'November 27, 2026',
    bio: 'Nate Frazier, a Drum and Bass DJ and producer based in Nashville, Tennessee, has been holding down his craft for over a decade. After opening for touring acts across the Southeast, Souljunk began releasing his own music in 2023 and rapidly became a staple in the US DnB scene—co-headlining The First Strike Tour, landing sync features during NBA, NHL, and NFL games, and playing prominent festivals across the US.',
    bioCardImage: bioSouljunk,
    bioCardAlt: 'Official Subharmonic Sessions Volume 3 bio flyer for Souljunk',
    links: [{ label: 'SoundCloud', href: 'https://soundcloud.com/search?q=souljunk%20dnb' }],
  },
  {
    id: 'subcybin',
    name: 'SUBCYBIN',
    editions: ['Vol. 2', 'Vol. 3', 'Vol. 4'],
    role: 'Resident & Multi-Volume Veteran',
    origin: 'Lafayette, LA',
    genres: ['Deep Dubstep', '140', 'Drum & Bass', 'Experimental Bass', 'UKG'],
    venuePlayed: 'Freetown Boom Boom Room & Tsunami',
    datePlayed: 'Sept 4 & Nov 27, 2026',
    setSlot: '11:00 PM – 12:00 AM (Vol. 2)',
    bio: 'Emerging in 2019 from Lafayette, Louisiana, SUBCYBIN blends deep dubstep, 140, drum & bass, experimental bass, and UKG into a genre-defying sound. Founded by Dylan Fryoux with a focus on introspective, heavy bass music inspired by the psychedelic experience, SUBCYBIN has taken stages across the USA with one message: “Expand consciousness through sound.”',
    bioCardImage: bioSubcybin,
    bioCardAlt: 'Official Subharmonic Sessions Volume 3 bio flyer for Subcybin',
    links: [
      { label: 'SoundCloud', href: 'https://soundcloud.com/subcybin_bass' },
      { label: 'EPK', href: 'https://epkbuilder.com/site/subcybin' },
    ],
  },
  {
    id: 'holly-jean',
    name: 'HOLLY JEAN',
    editions: ['Vol. 3'],
    role: 'Volume 3 Featured Artist',
    origin: 'South Louisiana',
    genres: ['House', 'Techno', 'Electro'],
    venuePlayed: 'Tsunami • Lafayette, LA',
    datePlayed: 'November 27, 2026',
    bio: 'Holly Jean is a house, techno, and electro-based DJ focused on bringing good vibes and high energy to the dance floor—music that makes you want to move and inspires you to let loose.',
    bioCardImage: bioHollyJean,
    bioCardAlt: 'Official Subharmonic Sessions Volume 3 bio flyer for Holly Jean',
  },
  {
    id: 'toro',
    name: 'TORO',
    editions: ['Vol. 3'],
    role: 'Volume 3 Featured Artist',
    origin: 'Honduras / Louisiana',
    genres: ['Dubstep', 'Hip Hop', 'House'],
    venuePlayed: 'Tsunami • Lafayette, LA',
    datePlayed: 'November 27, 2026',
    bio: 'Deep bass, uncontrollable groove, and a beat that won’t stop. Born on the beaches of Honduras, Toro brings a distinct style blending influences from hip hop, house, and dubstep with unmistakable rhythm and swagger.',
    bioCardImage: bioToro,
    bioCardAlt: 'Official Subharmonic Sessions Volume 3 bio flyer for Toro',
  },
  {
    id: 'eye10',
    name: 'EYE10',
    editions: ['Vol. 3'],
    role: 'Volume 3 Featured Artist',
    origin: 'South Louisiana',
    genres: ['Underground Bass', '140', 'Dubstep'],
    venuePlayed: 'Tsunami • Lafayette, LA',
    datePlayed: 'November 27, 2026',
    bio: 'Featured on the stacked Volume 3 takeover at Tsunami alongside Souljunk, Subcybin, Holly Jean, and Toro—bringing raw I-10 corridor bass energy to downtown Lafayette.',
  },
  {
    id: 'chilly-nelson',
    name: 'CHILLY NELSON',
    editions: ['Vol. 2'],
    role: 'Volume 2 Selector',
    origin: 'Lafayette, LA',
    genres: ['Underground Bass', 'Deep 140'],
    venuePlayed: 'Freetown Boom Boom Room • Lafayette, LA',
    datePlayed: 'September 4, 2026',
    setSlot: '9:00 PM – 10:00 PM',
    bio: 'Kicked off the scheduled billing right after Open Decks at Subharmonic Sessions Volume 2 inside Freetown Boom Boom Room, warming up the custom Little Sounds rig.',
  },
  {
    id: 'mc1r',
    name: 'MC1R',
    editions: ['Vol. 2'],
    role: 'Volume 2 Selector',
    origin: 'South Louisiana',
    genres: ['Experimental Bass', '140'],
    venuePlayed: 'Freetown Boom Boom Room • Lafayette, LA',
    datePlayed: 'September 4, 2026',
    setSlot: '10:00 PM – 11:00 PM',
    bio: 'Held down the 10–11 PM prime build slot at Freetown Boom Boom Room for Volume 2, pushing deep low-end pressure ahead of Subcybin and the midnight Special Guest.',
  },
  {
    id: 'treegaud',
    name: 'TREEGAUD',
    editions: ['Vol. 2'],
    role: 'Volume 2 Special Guest',
    origin: 'South Louisiana / Gulf Coast',
    genres: ['Deep Dubstep', '140', 'Experimental Bass'],
    venuePlayed: 'Freetown Boom Boom Room • Lafayette, LA',
    datePlayed: 'September 4, 2026',
    setSlot: '12:00 AM – 1:00 AM',
    bio: 'Headline Special Guest for Subharmonic Sessions Volume 2 inside Freetown Boom Boom Room—taking the midnight peak slot on the custom Little Sounds horn rig between Subcybin and OhNoItsDoug.',
  },
  {
    id: 'ohnoitsdoug',
    name: 'OHNOITSDOUG',
    editions: ['Vol. 2'],
    role: 'Volume 2 Closing Set',
    origin: 'South Louisiana',
    genres: ['Late-Night Bass', 'Dubstep', 'Experimental'],
    venuePlayed: 'Freetown Boom Boom Room • Lafayette, LA',
    datePlayed: 'September 4, 2026',
    setSlot: '1:00 AM – 2:00 AM',
    bio: 'Closed out Subharmonic Sessions Volume 2 from 1 AM until lights up at Freetown Boom Boom Room, capping off a landmark night powered by Little Sounds.',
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
    date: 'September 4, 2026',
    venue: 'Freetown Boom Boom Room • 300 McKinley St, Lafayette',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Farrington Enterprises (feat. Tree Gaud as 12–1 AM Special Guest & 8–9 PM Open Decks)',
  },
];

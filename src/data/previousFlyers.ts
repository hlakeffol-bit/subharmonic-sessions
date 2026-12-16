import flyerVol3 from '../assets/flyer-vol3.webp';
import flyerVol2 from '../assets/flyer-vol2.webp';
import flyerShowcase from '../assets/flyer-showcase.webp';
import storyLittleSounds from '../assets/story-little-sounds.webp';
import emblemVol3 from '../assets/emblem-vol3.webp';
import bioSouljunk from '../assets/bio-souljunk.webp';
import bioSubcybin from '../assets/bio-subcybin.webp';
import bioHollyJean from '../assets/bio-holly-jean.webp';
import bioToro from '../assets/bio-toro.webp';

export type FlyerCategory = 'main-flyer' | 'artist-spotlight' | 'origin-graphic';

export interface ArchivalFlyer {
  id: string;
  catalogCode: string;
  edition: string;
  title: string;
  date: string;
  time?: string;
  venue: string;
  address?: string;
  presenters: string;
  lineupSummary: string;
  category: FlyerCategory;
  image: string;
  alt: string;
  notes?: string;
}

export const previousFlyers: ArchivalFlyer[] = [
  {
    id: 'vol-3-main',
    catalogCode: 'ARCH // SS-03',
    edition: 'VOLUME 3',
    title: 'Subharmonic Sessions Vol. 3 — Souljunk at Tsunami',
    date: 'November 27, 2026',
    time: '9:00 PM – 2:00 AM',
    venue: 'Tsunami',
    address: '412 Jefferson St., Lafayette, LA 70501',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Wooksville',
    lineupSummary: 'Souljunk · Subcybin · Eye10 · Holly Jean · Toro',
    category: 'main-flyer',
    image: flyerVol3,
    alt: 'Subharmonic Sessions Volume 3 official flyer featuring Souljunk, Subcybin, Eye10, Holly Jean, and Toro at Tsunami in Lafayette, LA',
    notes: 'Downtown Lafayette takeover on Jefferson Street with full custom sound and laser/beam visuals.',
  },
  {
    id: 'vol-2-main',
    catalogCode: 'ARCH // SS-02',
    edition: 'VOLUME 2',
    title: 'Subharmonic Sessions Vol. 2 — Freetown Boom Boom Room',
    date: 'September 4, 2026',
    time: '8:00 PM – 2:00 AM',
    venue: 'Freetown Boom Boom Room',
    address: '300 McKinley St., Lafayette, LA 70501',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Farrington Enterprises',
    lineupSummary: 'Open Decks (8–9) · Chilly Nelson · MC1R · Subcybin · Tree Gaud (Special Guest) · OhNoItsDoug',
    category: 'main-flyer',
    image: flyerVol2,
    alt: 'Subharmonic Sessions Volume 2 printed handbill flyer for Friday Sept 4, 2026 at Freetown Boom Boom Room in Lafayette, LA',
    notes: 'Physical printed handbill edition. Doors at 8 PM with open decks until 9 PM. 21+ $10 / 18–21 $15.',
  },
  {
    id: 'showcase-main',
    catalogCode: 'ARCH // SS-01',
    edition: 'SHOWCASE',
    title: 'Subharmonic Sessions — Sound System Showcase',
    date: '2026',
    venue: 'Lafayette, Louisiana',
    presenters: 'Little Sounds (@_littlesounds)',
    lineupSummary: 'Sound · Production · Curated · Locally',
    category: 'main-flyer',
    image: flyerShowcase,
    alt: 'Subharmonic Sessions Sound System Showcase flyer featuring Little Sounds logo and wireframe illustration of custom horn-loaded speakers',
    notes: 'Original wireframe illustration showcasing the hand-built Little Sounds horn-loaded speaker array.',
  },
  {
    id: 'vol-3-bio-souljunk',
    catalogCode: 'BIO // SS-03A',
    edition: 'VOLUME 3',
    title: 'Artist Spotlight — Souljunk',
    date: 'November 27, 2026',
    venue: 'Tsunami • Lafayette, LA',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Wooksville',
    lineupSummary: 'Nashville Drum & Bass Headliner',
    category: 'artist-spotlight',
    image: bioSouljunk,
    alt: 'Subharmonic Sessions Volume 3 artist bio card for Souljunk',
  },
  {
    id: 'vol-3-bio-subcybin',
    catalogCode: 'BIO // SS-03B',
    edition: 'VOLUME 3',
    title: 'Artist Spotlight — Subcybin',
    date: 'November 27, 2026',
    venue: 'Tsunami • Lafayette, LA',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Wooksville',
    lineupSummary: 'Lafayette 140 / Deep Dubstep / DnB / UKG',
    category: 'artist-spotlight',
    image: bioSubcybin,
    alt: 'Subharmonic Sessions Volume 3 artist bio card for Subcybin',
  },
  {
    id: 'vol-3-bio-holly-jean',
    catalogCode: 'BIO // SS-03C',
    edition: 'VOLUME 3',
    title: 'Artist Spotlight — Holly Jean',
    date: 'November 27, 2026',
    venue: 'Tsunami • Lafayette, LA',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Wooksville',
    lineupSummary: 'House · Techno · Electro',
    category: 'artist-spotlight',
    image: bioHollyJean,
    alt: 'Subharmonic Sessions Volume 3 artist bio card for Holly Jean',
  },
  {
    id: 'vol-3-bio-toro',
    catalogCode: 'BIO // SS-03D',
    edition: 'VOLUME 3',
    title: 'Artist Spotlight — Toro',
    date: 'November 27, 2026',
    venue: 'Tsunami • Lafayette, LA',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Wooksville',
    lineupSummary: 'Hip Hop · House · Dubstep',
    category: 'artist-spotlight',
    image: bioToro,
    alt: 'Subharmonic Sessions Volume 3 artist bio card for Toro',
  },
  {
    id: 'vol-3-emblem',
    catalogCode: 'MARK // SS-03E',
    edition: 'VOLUME 3',
    title: 'Subharmonic Sessions Vol. 3 Seal',
    date: 'November 27, 2026',
    venue: 'Tsunami • Lafayette, LA',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Wooksville',
    lineupSummary: 'Official circular sound-system crest for Volume 3',
    category: 'origin-graphic',
    image: emblemVol3,
    alt: 'Circular Subharmonic Sessions Volume 3 emblem with custom horn speaker stack',
  },
  {
    id: 'little-sounds-story',
    catalogCode: 'ORIG // LS-01',
    edition: 'ORIGIN',
    title: 'One Year of Little Sounds — Story Card',
    date: '2026',
    venue: 'Lafayette, Louisiana',
    presenters: 'Holden Lake • Little Sounds',
    lineupSummary: 'From Tipper & Friends Orion 2025 afters to South Louisiana’s custom sound system',
    category: 'origin-graphic',
    image: storyLittleSounds,
    alt: 'Subharmonic Sessions Sound System Showcase origin story graphic for Little Sounds',
  },
];

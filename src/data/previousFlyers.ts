import flyerVol3 from '../assets/flyer-vol3.webp';
import flyerVol2 from '../assets/flyer-vol2.webp';
import flyerVol2Lineup from '../assets/flyer-vol2-lineup.webp';
import flyerVol1 from '../assets/flyer-vol1.webp';
import flyerShowcase from '../assets/flyer-showcase.webp';
import storyLittleSounds from '../assets/story-little-sounds.webp';
import aboutLittleSounds from '../assets/about-little-sounds.webp';
import emblemVol3 from '../assets/emblem-vol3.webp';
import bioSouljunk from '../assets/bio-souljunk.webp';
import bioSubcybin from '../assets/bio-subcybin.webp';
import bioHollyJean from '../assets/bio-holly-jean.webp';
import bioToro from '../assets/bio-toro.webp';
import bioChillyNelson from '../assets/bio-v1-chilly-nelson.webp';
import bioMc1r from '../assets/bio-v1-mc1r.webp';
import bioTrippinSax from '../assets/bio-v2-trippin-sax.webp';
import bioDiskade from '../assets/bio-v2-diskade.webp';
import bioSolV2 from '../assets/bio-v2-sol.webp';

export type FlyerCategory = 'main-flyer' | 'artist-spotlight' | 'little-sounds';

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
  // MAIN EVENT FLYERS (Vol. 3, Vol. 2, Vol. 1)
  {
    id: 'vol-3-main',
    catalogCode: 'VOL. 03',
    edition: 'VOLUME 3',
    title: 'Subharmonic Sessions Volume 3 — Tsunami',
    date: 'November 27, 2026',
    time: '10:00 PM – 2:00 AM',
    venue: 'Tsunami',
    address: '412 Jefferson St., Lafayette, LA 70501',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Wooksville',
    lineupSummary: 'Souljunk · Subcybin · Eye10 · Holly Jean · Toro',
    category: 'main-flyer',
    image: flyerVol3,
    alt: 'Subharmonic Sessions Volume 3 official flyer featuring Souljunk, Subcybin, Eye10, Holly Jean, and Toro at Tsunami in Lafayette, LA',
  },
  {
    id: 'vol-2-main',
    catalogCode: 'VOL. 02',
    edition: 'VOLUME 2',
    title: 'Subharmonic Sessions Volume 2 — Set Times Flyer',
    date: 'October 9, 2026',
    time: '8:00 PM – 2:00 AM',
    venue: 'Freetown Boom Boom Room',
    address: '300 McKinley St., Lafayette, LA 70501',
    presenters: 'Little Sounds × Duck N’ Moose Productions',
    lineupSummary: 'SoL (8PM) · BA$H (9PM) · Diskade (10PM) · D.PAD (11PM) · Trippin Sax (12AM) · Gzzrd (1AM)',
    category: 'main-flyer',
    image: flyerVol2,
    alt: 'Subharmonic Sessions Volume 2 notebook set times flyer for Oct 9 at Freetown Boom Boom Room',
  },
  {
    id: 'vol-2-lineup',
    catalogCode: 'VOL. 02B',
    edition: 'VOLUME 2',
    title: 'Subharmonic Sessions Volume 2 — Lineup Poster',
    date: 'October 9, 2026',
    time: '8:00 PM – 2:00 AM',
    venue: 'Freetown Boom Boom Room',
    address: '300 McKinley St., Lafayette, LA 70501',
    presenters: 'Little Sounds × Duck N’ Moose Productions',
    lineupSummary: 'Trippin Sax · Gzzrd · D.PAD · Diskade · BA$H · SoL',
    category: 'main-flyer',
    image: flyerVol2Lineup,
    alt: 'Subharmonic Sessions Volume 2 lineup poster for Oct 9 at Freetown Boom Boom Room',
  },
  {
    id: 'vol-1-main',
    catalogCode: 'VOL. 01',
    edition: 'VOLUME 1',
    title: 'Subharmonic Sessions Volume 1 — Freetown Boom Boom Room',
    date: 'September 4, 2026',
    time: '8:00 PM – 2:00 AM',
    venue: 'Freetown Boom Boom Room',
    address: '300 McKinley St., Lafayette, LA 70501',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Farrington Enterprises',
    lineupSummary: 'Chilly Nelson (9–10) · MC1R (10–11) · Subcybin (11–12) · Tree Gaud (12–1) · Gzzrd (1–2)',
    category: 'main-flyer',
    image: flyerVol1,
    alt: 'Subharmonic Sessions Volume 1 original flyer for Friday Sept 4, 2026 at Freetown Boom Boom Room featuring Chilly Nelson, MC1R, Subcybin, Tree Gaud, and Gzzrd',
    notes: 'The very first Subharmonic Sessions show at Freetown Boom Boom Room.',
  },

  // ARTIST SPOTLIGHT CARDS (Vol. 3, Vol. 2, Vol. 1)
  {
    id: 'vol-3-bio-souljunk',
    catalogCode: 'VOL. 03 // BIO',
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
    catalogCode: 'VOL. 03 // BIO',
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
    catalogCode: 'VOL. 03 // BIO',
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
    catalogCode: 'VOL. 03 // BIO',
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
    id: 'vol-2-spot-trippin-sax',
    catalogCode: 'VOL. 02 // CARD',
    edition: 'VOLUME 2',
    title: 'Volume 2 Spotlight — Trippin Sax',
    date: 'October 9, 2026',
    venue: 'Freetown Boom Boom Room • Lafayette, LA',
    presenters: 'Little Sounds × Duck N’ Moose Productions',
    lineupSummary: 'Volume 2 Headliner',
    category: 'artist-spotlight',
    image: bioTrippinSax,
    alt: 'Subharmonic Sessions Volume 2 spotlight card for Trippin Sax',
  },
  {
    id: 'vol-2-spot-diskade',
    catalogCode: 'VOL. 02 // CARD',
    edition: 'VOLUME 2',
    title: 'Volume 2 Spotlight — Diskade',
    date: 'October 9, 2026',
    venue: 'Freetown Boom Boom Room • Lafayette, LA',
    presenters: 'Little Sounds × Duck N’ Moose Productions',
    lineupSummary: 'Volume 2 Support',
    category: 'artist-spotlight',
    image: bioDiskade,
    alt: 'Subharmonic Sessions Volume 2 spotlight card for Diskade',
  },
  {
    id: 'vol-2-spot-sol',
    catalogCode: 'VOL. 02 // CARD',
    edition: 'VOLUME 2',
    title: 'Volume 2 Spotlight — SoL',
    date: 'October 9, 2026',
    venue: 'Freetown Boom Boom Room • Lafayette, LA',
    presenters: 'Little Sounds',
    lineupSummary: 'Sounds of Light — Bass People Places Better Days',
    category: 'artist-spotlight',
    image: bioSolV2,
    alt: 'Subharmonic Sessions Volume 2 spotlight card for SoL',
  },
  {
    id: 'vol-1-bio-chilly-nelson',
    catalogCode: 'VOL. 01 // BIO',
    edition: 'VOLUME 1',
    title: 'Volume 1 Artist Showcase — Chilly Nelson',
    date: 'September 4, 2026',
    venue: 'Freetown Boom Boom Room • Lafayette, LA',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Farrington Enterprises',
    lineupSummary: 'Underground House · Disco · Techno',
    category: 'artist-spotlight',
    image: bioChillyNelson,
    alt: 'Subharmonic Sessions Volume 1 artist showcase card for Chilly Nelson',
  },
  {
    id: 'vol-1-bio-mc1r',
    catalogCode: 'VOL. 01 // BIO',
    edition: 'VOLUME 1',
    title: 'Volume 1 Artist Showcase — MC1R',
    date: 'September 4, 2026',
    venue: 'Freetown Boom Boom Room • Lafayette, LA',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Farrington Enterprises',
    lineupSummary: 'Classical × House / DnB / 140 / Downtempo / Techno',
    category: 'artist-spotlight',
    image: bioMc1r,
    alt: 'Subharmonic Sessions Volume 1 artist showcase card for MC1R',
  },

  // LITTLE SOUNDS GRAPHICS & STORY
  {
    id: 'showcase-main',
    catalogCode: 'LITTLE SOUNDS',
    edition: 'SHOWCASE',
    title: 'Sound System Showcase Graphic',
    date: '2026',
    venue: 'Lafayette, LA',
    presenters: 'Little Sounds (@_littlesounds)',
    lineupSummary: 'Sound · Production · Curated · Locally',
    category: 'little-sounds',
    image: flyerShowcase,
    alt: 'Subharmonic Sessions Sound System Showcase graphic',
  },
  {
    id: 'little-sounds-about',
    catalogCode: 'LITTLE SOUNDS',
    edition: 'ABOUT',
    title: 'About Little Sounds',
    date: '2026',
    venue: 'Lafayette, LA',
    presenters: 'Little Sounds (@_littlesounds)',
    lineupSummary: 'Quality sound combined with intimate atmospheres',
    category: 'little-sounds',
    image: aboutLittleSounds,
    alt: 'Little Sounds mission card graphic',
  },
  {
    id: 'little-sounds-story',
    catalogCode: 'LITTLE SOUNDS',
    edition: 'STORY',
    title: 'One Year of Little Sounds',
    date: '2026',
    venue: 'Lafayette, LA',
    presenters: 'Holden Lake • Little Sounds',
    lineupSummary: 'How Little Sounds got started in Lafayette, Louisiana',
    category: 'little-sounds',
    image: storyLittleSounds,
    alt: 'One Year of Little Sounds story card',
  },
  {
    id: 'vol-3-emblem',
    catalogCode: 'VOL. 03 // SEAL',
    edition: 'VOLUME 3',
    title: 'Subharmonic Sessions Volume 3 Emblem',
    date: 'November 27, 2026',
    venue: 'Tsunami • Lafayette, LA',
    presenters: 'Little Sounds × Duck N’ Moose Productions × Wooksville',
    lineupSummary: 'Volume 3 circular emblem',
    category: 'little-sounds',
    image: emblemVol3,
    alt: 'Subharmonic Sessions Volume 3 circular emblem',
  },
];

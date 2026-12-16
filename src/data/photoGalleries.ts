import photoV1Handbill from '../assets/photo-v1-handbill.webp';
import photoV2Crowd from '../assets/photo-v2-crowd.webp';
import photoV2LiveRoom from '../assets/photo-v2-live-room.webp';
import photoV2Loadin from '../assets/photo-v2-loadin.webp';
import photoExtraBarVisuals from '../assets/photo-extra-bar-visuals.webp';
import photoExtraOutdoorStage from '../assets/photo-extra-outdoor-stage.webp';
import type { PastSessionId } from './pastSessions';

export type PhotoGalleryId = 'vol-2' | 'vol-1' | 'vol-3' | 'other-nights';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  takenDisplay: string;
  exifTimestamp: string;
  camera: string;
  location: string;
  orientation: 'landscape' | 'portrait';
}

export interface SessionGallery {
  id: PhotoGalleryId;
  pastSessionId?: PastSessionId;
  tabLabel: string;
  shortLabel: string;
  title: string;
  date: string;
  venue: string;
  summary: string;
  photos: GalleryPhoto[];
  emptyNote?: string;
}

export const photoGalleries: SessionGallery[] = [
  {
    id: 'vol-2',
    pastSessionId: 'vol-2',
    tabLabel: 'Vol. 2 — Freetown',
    shortLabel: 'VOLUME 2 GALLERY',
    title: 'Subharmonic Sessions Volume 2',
    date: 'October 9, 2026',
    venue: 'Freetown Boom Boom Room · Lafayette, LA',
    summary:
      'Catalogued from EXIF timestamps on Oct 8–9, 2026 at Freetown Boom Boom Room—from load-in the night before to the packed floor and live room lighting.',
    photos: [
      {
        id: 'v2-crowd',
        src: photoV2Crowd,
        alt: 'Packed dance floor and purple lighting inside Freetown Boom Boom Room during Subharmonic Sessions Volume 2',
        caption: 'Inside Freetown Boom Boom Room during Volume 2 with the floor lit up.',
        takenDisplay: 'Oct 9, 2026 · 10:03 PM CDT',
        exifTimestamp: '2026:10:09 22:03:17 -05:00',
        camera: 'Pixel 8a',
        location: 'Freetown Boom Boom Room, Lafayette, LA',
        orientation: 'landscape',
      },
      {
        id: 'v2-live-room',
        src: photoV2LiveRoom,
        alt: 'Live booth and cyan/purple LED light bars in haze inside Freetown Boom Boom Room during Volume 2',
        caption: 'Haze, LED bars, and late-night lighting around the booth.',
        takenDisplay: 'Oct 9, 2026 · 10:42 PM CDT',
        exifTimestamp: '2026:10:09 22:42:25 -05:00',
        camera: 'Pixel 8a',
        location: 'Freetown Boom Boom Room, Lafayette, LA',
        orientation: 'portrait',
      },
      {
        id: 'v2-loadin',
        src: photoV2Loadin,
        alt: 'Stage setup inside Freetown Boom Boom Room the night before Subharmonic Sessions Volume 2',
        caption: 'Stage load-in at Freetown Boom Boom Room the night before Volume 2.',
        takenDisplay: 'Oct 8, 2026 · 10:06 PM CDT',
        exifTimestamp: '2026:10:08 22:06:40 -05:00',
        camera: 'Pixel 8a',
        location: 'Freetown Boom Boom Room, Lafayette, LA',
        orientation: 'portrait',
      },
    ],
  },
  {
    id: 'vol-1',
    pastSessionId: 'vol-1',
    tabLabel: 'Vol. 1 — Freetown',
    shortLabel: 'VOLUME 1 GALLERY',
    title: 'Subharmonic Sessions Volume 1',
    date: 'September 4, 2026',
    venue: 'Freetown Boom Boom Room · Lafayette, LA',
    summary:
      'Lead-up photo catalogued by EXIF ahead of the inaugural Subharmonic Sessions at Freetown Boom Boom Room.',
    photos: [
      {
        id: 'v1-handbill',
        src: photoV1Handbill,
        alt: 'Hand holding freshly printed black-and-white Subharmonic Sessions Volume 1 handbill flyer for Sept 4',
        caption: 'Freshly printed Volume 1 handbill flyers in hand ahead of the Sept 4 debut at Freetown.',
        takenDisplay: 'Aug 24, 2026 · 10:49 AM CDT',
        exifTimestamp: '2026:08:24 10:49:48 -05:00',
        camera: 'Pixel 8a',
        location: 'Lafayette, LA',
        orientation: 'portrait',
      },
    ],
    emptyNote:
      'Only video clips were captured inside the room on Sept 4—more Volume 1 still photos can be added here anytime.',
  },
  {
    id: 'vol-3',
    pastSessionId: 'vol-3',
    tabLabel: 'Vol. 3 — Tsunami',
    shortLabel: 'VOLUME 3 GALLERY',
    title: 'Subharmonic Sessions Volume 3',
    date: 'November 27, 2026',
    venue: 'Tsunami · 412 Jefferson St, Lafayette, LA',
    summary:
      'Gallery reserved for November 27, 2026 photos from Tsunami in downtown Lafayette.',
    photos: [],
    emptyNote:
      'No still photos from November 27 at Tsunami were in the uploaded albums yet—drop a photo link whenever you have them and they will go right in here.',
  },
  {
    id: 'other-nights',
    tabLabel: 'Pop-Ups & Other Nights',
    shortLabel: 'BETWEEN SESSIONS',
    title: 'Little Sounds Pop-Ups & Other Nights',
    date: 'Sept 25 & Dec 5, 2026',
    venue: 'Lafayette & South Louisiana',
    summary:
      'Event photos whose EXIF timestamps fall between official Subharmonic Sessions dates—catalogued accurately by the night they were taken.',
    photos: [
      {
        id: 'extra-bar-visuals',
        src: photoExtraBarVisuals,
        alt: 'Downtown Lafayette bar crowd under chandeliers and projection visuals on September 25, 2026',
        caption: 'Projection visuals across the wall and crowd at the bar downtown on Jefferson St.',
        takenDisplay: 'Sept 25, 2026 · 11:47 PM CDT',
        exifTimestamp: '2026:09:25 23:47:29 -05:00',
        camera: 'Pixel 8a',
        location: 'Downtown Lafayette, LA',
        orientation: 'landscape',
      },
      {
        id: 'extra-outdoor-stage',
        src: photoExtraOutdoorStage,
        alt: 'Outdoor rustic wooden stage lit with red and blue lights and a disco ball on December 5, 2026',
        caption: 'Covered outdoor wooden stage dialed in under red and blue stage lighting.',
        takenDisplay: 'Dec 5, 2026 · 6:24 PM CST',
        exifTimestamp: '2026:12:05 18:24:05 -06:00',
        camera: 'iPhone 17 Pro',
        location: 'South Louisiana',
        orientation: 'landscape',
      },
    ],
  },
];

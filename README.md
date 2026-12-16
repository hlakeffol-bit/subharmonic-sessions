# SUBHARMONIC SESSIONS — South Louisiana

Official website for **Subharmonic Sessions** (`Little Sounds × Duck N' Moose Productions`), built with React, Vite, TypeScript, and Vanilla CSS.

## Pages Included

- **Main Page (`#/`)**: Current flyer (**Subharmonic Sessions IV** at The Pit, Dec 18, 2026), live countdown to doors, venue & door ticket details, all current DJs (**Dublink, Yodev, Animal Drums, Gzzrd × Subcybin, Sol, Snupi**), custom horn rig & Little Sounds origin story, and email list signup.
- **Previous Artists (`#/artists`)**: Searchable, filterable roster of past Subharmonic Sessions alumni (**Vol. 3 at Tsunami** & **Vol. 2 at Freetown Boom Boom Room**) with real artist bios and full-screen official bio cards.
- **Previous Flyers (`#/flyers`)**: Filterable archival poster wall featuring real flyers from **Vol. 3**, **Vol. 2**, the **Sound System Showcase**, artist spotlight cards, and the Little Sounds origin graphic—with keyboard-accessible full-screen lightbox inspection.

## Quick Edits (No Code Changes Needed)

All content lives under `src/data/`:

- `src/data/currentSession.ts` — Update the current flyer, date, venue, Posh RSVP URL, door pricing, and current DJ lineup.
- `src/data/previousArtists.ts` — Add past DJs, bios, bio card graphics, and edition tags.
- `src/data/previousFlyers.ts` — Add new archival flyers as sessions wrap up.
- `src/data/siteConfig.ts` — Connect your email list by pasting your Formspree endpoint (e.g. `https://formspree.io/f/yourFormId`) or custom webhook URL into `emailCapture.webhookUrl`. When left blank, signups save locally in the browser with one-click CSV export.

## Local Development & Deployment

```bash
npm install
npm run dev
npm run build
```

Deploy `dist/` to Vercel, Netlify, or Cloudflare Pages (`npm run build` → output directory `dist`).

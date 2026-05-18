# Camino al Exilio — Website

EPK landing page for the band, built with Vite + React + TypeScript + Tailwind.

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build to dist/
npm run preview      # preview the production build locally
npm run typecheck    # run TypeScript without emitting
```

## Editing content

All editable content lives in `src/config/`. Open any of these files in your editor — TypeScript will autocomplete the required fields:

| File | What's in it |
|---|---|
| `site.ts` | Band name, taglines, booking email, manager, social links, location |
| `sections.ts` | Show/hide each section of the page with a single boolean |
| `theme.ts` | Default accent color and feature toggles (grain, spotlight, loader) |
| `members.ts` | Band members (name, role, photos) |
| `shows.ts` | Upcoming shows |
| `gallery.ts` | Photo grid |
| `videos.ts` | Featured YouTube videos |
| `instagram.ts` | Curated Instagram posts |
| `i18n/es.ts` | All Spanish copy |
| `i18n/en.ts` | All English copy |

### Adding a show

Open `src/config/shows.ts` and add an entry to the array:

```ts
{
  date: '2026-09-14',                    // ISO date
  venue: 'Teatro Mayor',
  city: 'Bogotá',
  note: { es: 'Especial 1 año', en: '1-year special' },
  status: 'tickets',                     // 'tickets' | 'sold' | 'free'
  link: 'https://...',
}
```

### Adding a band member

Drop the two photos into `public/assets/`, then add an entry in `src/config/members.ts`:

```ts
{
  name: 'Nombre',
  role_es: 'Rol',
  role_en: 'Role',
  photo: '/assets/photo.jpg',
  photo_alt: '/assets/photo_2.jpg',
}
```

### Hiding or showing a section

Open `src/config/sections.ts` and flip the boolean. The section disappears from the page and its link is removed from the header nav automatically.

```ts
export const sections = {
  hero: true,
  sobre: true,
  shows: true,
  galeria: true,
  videos: true,
  instagram: false,   // hidden
  contacto: true,
};
```

### Clipping a video to a specific segment

Each entry in `src/config/videos.ts` can take optional `start` and `end` fields (in seconds). Use the same `id` across multiple entries to feature different moments from one source video:

```ts
{
  id: 'AbCdEf12345',
  title_es: 'Solo de Sergio',
  title_en: "Sergio's solo",
  duration: '0:32',
  views: '—',
  thumb: '/assets/sergio.jpg',
  start: 92,   // begin playback at 1:32
  end: 124,    // stop at 2:04
}
```

YouTube doesn't expose thumbnails at arbitrary timestamps, so provide your own `thumb` image for clips.

### Changing the accent color

Edit `src/config/theme.ts` and set `accent` to one of `'mint' | 'amber' | 'crimson' | 'ice'`. To add a brand-new color, add it to `ACCENT_PRESETS` in the same file.

### Connecting the contact form

The form currently mocks a successful submit. To connect a real provider (Web3Forms, Resend, etc.), edit `src/adapters/form.ts` — that file is the single integration point.

## Project structure

```
public/
└── assets/              # static images served at /assets/*
src/
├── adapters/            # third-party integrations (form)
├── components/
│   ├── sections/        # page sections
│   └── ui/              # reusable primitives
├── config/              # editable content (see above)
├── hooks/               # custom React hooks
├── lib/                 # pure helpers (date formatting, etc.)
├── styles/
│   └── globals.css      # CSS variables, grain texture, panel motif
├── types/
│   └── content.ts       # shared TypeScript interfaces
├── App.tsx              # top-level composition
└── main.tsx             # entry point
```

## Dev mode tweaks

When running `npm run dev`, a small gear icon appears in the bottom-left. Open it to live-toggle the accent color and effects (grain, spotlight, loader). These tweaks are stored in `localStorage` per-browser and **never ship to production** — the production site always uses the values from `src/config/theme.ts`.

## Deploying

The build output in `dist/` is static — drop it on Vercel, Cloudflare Pages, Netlify, or any static host. No backend required (until you swap the form adapter for a real service).

```bash
npm run build
# upload contents of dist/
```

import type { Video } from '@/types/content';

/**
 * Featured YouTube videos. Each entry renders as a tile that opens a YouTube
 * iframe on click.
 *
 * • `id` is the YouTube video ID (the part after `?v=` in the URL).
 * • `start` and `end` (in seconds) clip a segment of a longer video. Multiple
 *   tiles can share the same `id` with different ranges to feature different
 *   moments from one source video.
 * • `thumb` is your own thumbnail image (recommended for clips, since YouTube
 *   doesn't expose frames at arbitrary timestamps). Leave empty to fall back to
 *   YouTube's default `hqdefault` thumbnail for `id`.
 * • `duration` shown in the badge:
 *     – Clipped video (`start` + `end` set) → computed automatically from the
 *       range; you don't need to fill in `duration`.
 *     – Whole video (no `start`/`end`) → type `duration` manually
 *       (e.g. "3:21") since we don't fetch it from YouTube.
 *     – Neither set → the badge shows "—".
 *
 * The first entry renders large; the next two stack on the right.
 *
 * ─── Recipes ────────────────────────────────────────────────────────────────
 *
 * 1. CLIP — a 1-minute segment from minute 0:30 to 1:30 of a longer video.
 *    Provide `start`, `end`, and a custom `thumb` (YouTube can't generate a
 *    thumbnail at an arbitrary timestamp). Skip `duration` — it's auto-calculated.
 *
 *      {
 *        id: 'AbCdEf12345',
 *        title_es: 'Solo de Sergio',
 *        title_en: "Sergio's solo",
 *        views: '—',
 *        thumb: '/assets/sergio_solo.jpg',
 *        start: 30,    // 0:30
 *        end: 90,      // 1:30
 *      }
 *
 * 2. WHOLE VIDEO — full upload from start to end. Skip `start`/`end`. Fill in
 *    `duration` manually so the badge shows the correct length. Leave `thumb`
 *    empty to use YouTube's default thumbnail, or set your own.
 *
 *      {
 *        id: 'AbCdEf12345',
 *        title_es: 'Cover completo — Do I Wanna Know?',
 *        title_en: 'Full cover — Do I Wanna Know?',
 *        duration: '4:32',
 *        views: '18.4K',
 *        thumb: '',     // → uses https://i.ytimg.com/vi/AbCdEf12345/hqdefault.jpg
 *      }
 *
 * ────────────────────────────────────────────────────────────────────────────
 */
export const videos: Video[] = [
  // CLIP example: plays seconds 2 → 180 of the source video
  {
    id: 'YWqBv9apTbs',
    title_es: 'Crying Lightning — en vivo en Latora Bar',
    title_en: 'Crying Lightning — live at Latora Bar',
    views: '18.4K',
    thumb: '/assets/band_playing.jpg',
    start: 2,
    end: 180,
  },
  // WHOLE VIDEO example: no start/end → plays from beginning.
  // Add `duration: '3:21'` to show the length in the corner badge.
  {
    id: '84o1VN2gtd4',
    title_es: 'R U Mine? — Sala Cero, abril 2026',
    title_en: 'R U Mine? — Sala Cero, April 2026',
    duration: '3:20',
    views: '9.7K',
    thumb: '/assets/camilo_2.jpg',
  },
  {
    id: 'dQw4w9WgXcQ',
    title_es: '505 (acústico) — sesión en estudio',
    title_en: '505 (acoustic) — studio session',
    duration: '3:34',
    views: '23.1K',
    thumb: '/assets/sergio_2.jpg',
  },
];

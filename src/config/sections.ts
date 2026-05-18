/**
 * Section visibility. Flip any value to `false` to hide that section from the
 * site and remove its link from the header navigation automatically.
 *
 * Order here matches render order in `App.tsx`. To reorder sections you also
 * need to reorder the JSX — but toggling visibility just needs this file.
 */

export type SectionKey =
  | 'hero'
  | 'sobre'
  | 'shows'
  | 'galeria'
  | 'videos'
  | 'instagram'
  | 'contacto';

export const sections: Record<SectionKey, boolean> = {
  hero: true,
  sobre: true,
  shows: true,
  galeria: true,
  videos: true,
  instagram: false,
  contacto: true,
};

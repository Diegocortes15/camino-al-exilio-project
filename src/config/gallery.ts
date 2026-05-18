import type { GalleryItem } from '@/types/content';

/**
 * Gallery grid. `span` controls layout size:
 *   ""                          → 1x1 (default)
 *   "col-span-2"                → 2 columns wide
 *   "row-span-2"                → 2 rows tall
 *   "row-span-2 col-span-2"     → 2x2 hero tile
 *
 * The grid is 2 cols on mobile, 4 cols on md+.
 */
export const gallery: GalleryItem[] = [
  { src: '/assets/band_playing.jpg', span: 'row-span-2 col-span-2' },
  { src: '/assets/camilo.jpg' },
  { src: '/assets/mike.jpg' },
  { src: '/assets/camila.jpg', span: 'row-span-2' },
  { src: '/assets/nicolas.jpg' },
  { src: '/assets/sergio.jpg' },
  { src: '/assets/band.jpg', span: 'col-span-2' },
  { src: '/assets/camilo_2.jpg' },
  { src: '/assets/sergio_2.jpg' },
];

import type { IgPost } from '@/types/content';

/**
 * Curated Instagram posts. For now these use local images as placeholders.
 * To embed real IG posts later, replace `src` with the IG image CDN URL and
 * `link` with the post URL.
 */
export const igPosts: IgPost[] = [
  {
    src: '/assets/band.jpg',
    likes: '1,284',
    caption_es: 'Sala llena anoche. Gracias Bogotá.',
    caption_en: 'Sold out last night. Thanks Bogotá.',
  },
  {
    src: '/assets/camila.jpg',
    likes: '892',
    caption_es: 'Camila partiendo platillos otra vez.',
    caption_en: 'Camila breaking cymbals again.',
  },
  {
    src: '/assets/camilo_2.jpg',
    likes: '1,047',
    caption_es: 'Soundcheck · Sala Cero',
    caption_en: 'Soundcheck · Sala Cero',
  },
  {
    src: '/assets/mike_2.jpg',
    likes: '734',
    caption_es: 'Esa línea de bajo en R U Mine?',
    caption_en: 'That bass line in R U Mine?',
  },
  {
    src: '/assets/nicolas_2.jpg',
    likes: '612',
    caption_es: 'Nuevo pedal, sonido viejo.',
    caption_en: 'New pedal, old sound.',
  },
  {
    src: '/assets/band_playing.jpg',
    likes: '1,531',
    caption_es: 'Próximas fechas en bio.',
    caption_en: 'Next dates in bio.',
  },
];

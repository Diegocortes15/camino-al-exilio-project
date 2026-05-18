import type { Member } from '@/types/content';

/**
 * Band members. Order here = display order on site.
 * Each member needs two photos — primary and hover-alt.
 */
export const members: Member[] = [
  {
    name: 'Camilo',
    role_es: 'Voz · Armónica',
    role_en: 'Vocals · Harmonica',
    photo: '/assets/camilo.jpg',
    photo_alt: '/assets/camilo_2.jpg',
  },
  {
    name: 'Nicolás',
    role_es: 'Guitarra rítmica · Coros',
    role_en: 'Rhythm guitar · Backing vocals',
    photo: '/assets/nicolas.jpg',
    photo_alt: '/assets/nicolas_2.jpg',
  },
  {
    name: 'Sergio',
    role_es: 'Guitarra líder · Teclados',
    role_en: 'Lead guitar · Keys',
    photo: '/assets/sergio.jpg',
    photo_alt: '/assets/sergio_2.jpg',
  },
  {
    name: 'Mike',
    role_es: 'Bajo',
    role_en: 'Bass',
    photo: '/assets/mike.jpg',
    photo_alt: '/assets/mike_2.jpg',
  },
  {
    name: 'Camila',
    role_es: 'Batería',
    role_en: 'Drums',
    photo: '/assets/camila.jpg',
    photo_alt: '/assets/camila_2.jpg',
  },
];

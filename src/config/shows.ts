import type { Show } from '@/types/content';

/**
 * Upcoming shows. Add new entries at the end; sort order is preserved.
 * Past shows can be deleted or left here (they'll still render — filtering by
 * date is a future enhancement if needed).
 *
 * `date` must be ISO format (YYYY-MM-DD). The UI derives day and month from it.
 */
export const shows: Show[] = [
  {
    date: '2026-05-24',
    venue: 'Latora Bar',
    city: 'Bogotá',
    note: { es: 'Noche indie + invitados', en: 'Indie night + guests' },
    status: 'tickets',
    link: '#',
  },
  {
    date: '2026-06-07',
    venue: 'El Goce Pagano',
    city: 'Bogotá',
    note: { es: 'Set completo · 90 min', en: 'Full set · 90 min' },
    status: 'tickets',
    link: '#',
  },
  {
    date: '2026-06-21',
    venue: 'Sala Cero',
    city: 'Medellín',
    note: { es: 'Primera vez en Medellín', en: 'First time in Medellín' },
    status: 'sold',
    link: '#',
  },
  {
    date: '2026-07-12',
    venue: 'Festival Rock al Parque (Carpa Bio)',
    city: 'Bogotá',
    note: { es: 'Showcase tributos', en: 'Tribute showcase' },
    status: 'free',
    link: '#',
  },
  {
    date: '2026-08-02',
    venue: 'Smoking Molly',
    city: 'Cali',
    note: { es: 'Gira occidente', en: 'West-coast tour' },
    status: 'tickets',
    link: '#',
  },
];

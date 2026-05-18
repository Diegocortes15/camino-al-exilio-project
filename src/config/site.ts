import type { SiteConfig } from '@/types/content';

/**
 * Global site info. Update this file to change band-wide values that appear
 * across multiple sections (header, footer, contact, meta).
 */
export const site: SiteConfig = {
  name: 'Camino al Exilio',
  tagline_es: 'Tributo a Arctic Monkeys · Bogotá',
  tagline_en: 'Arctic Monkeys tribute · Bogotá',
  bookingEmail: 'booking@caminoalexilio.com',
  manager: {
    name: 'John Doe',
    phone: '+57 000 000 000',
    hours_es: 'WhatsApp · Lun-Sáb 10-19',
    hours_en: 'WhatsApp · Mon-Sat 10-19',
  },
  social: {
    instagram: 'https://instagram.com/caminoalexilio',
    youtube: 'https://youtube.com/@CaminoAlExilio',
    spotify: '',
    tiktok: '',
  },
  location: {
    city: 'Bogotá',
    country: 'Colombia',
    coordinates: '04°42′N 74°04′W',
  },
  logo: '/assets/logo.jpg',
};

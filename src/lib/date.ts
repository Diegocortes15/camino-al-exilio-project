import type { Lang } from '@/types/content';

const MONTHS_ES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
const MONTHS_EN = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export function formatShowDate(iso: string, lang: Lang) {
  // Parse without timezone shenanigans: ISO YYYY-MM-DD is unambiguous.
  const [y, m, d] = iso.split('-').map((s) => Number.parseInt(s, 10));
  const months = lang === 'es' ? MONTHS_ES : MONTHS_EN;
  return {
    d: String(d).padStart(2, '0'),
    m: months[(m - 1) % 12],
    y: String(y),
  };
}

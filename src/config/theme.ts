import type { ThemeConfig } from '@/types/content';

/**
 * Available accent colors. Add new presets here and they'll appear in the
 * TweaksPanel automatically (dev mode only).
 */
export const ACCENT_PRESETS = {
  mint: { hex: '#6fe5c2', rgb: '111, 229, 194' },
  amber: { hex: '#f0a04b', rgb: '240, 160, 75' },
  crimson: { hex: '#e25b4a', rgb: '226, 91, 74' },
  ice: { hex: '#9fd0ff', rgb: '159, 208, 255' },
} as const;

/**
 * Default theme. The TweaksPanel (dev only) can override at runtime —
 * to change production defaults, edit this object.
 */
export const theme: ThemeConfig = {
  accent: 'mint',
  grain: true,
  spotlight: true,
  loader: true,
};

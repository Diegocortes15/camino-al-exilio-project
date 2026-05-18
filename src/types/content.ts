/**
 * Shared content types. Edit `src/config/*` files to change site data — these
 * types tell your editor exactly which fields each piece of content requires.
 */

export type Lang = 'es' | 'en';

/** A bilingual string. Provide both languages; the UI picks based on current lang. */
export interface Localized {
  es: string;
  en: string;
}

export interface Member {
  /** Display name */
  name: string;
  /** Role in Spanish (e.g. "Voz · Armónica") */
  role_es: string;
  /** Role in English (e.g. "Vocals · Harmonica") */
  role_en: string;
  /** Primary photo path relative to `public/` (e.g. "/assets/camilo.jpg") */
  photo: string;
  /** Alternate photo shown on hover */
  photo_alt: string;
}

export type ShowStatus = 'tickets' | 'sold' | 'free';

export interface Show {
  /** ISO date (YYYY-MM-DD). Day and month are derived from this. */
  date: string;
  venue: string;
  city: string;
  /** Bilingual short note (e.g. "Set completo · 90 min") */
  note: Localized;
  status: ShowStatus;
  /** External link (tickets / venue / event page). Use "#" if not available yet. */
  link: string;
}

export interface GalleryItem {
  /** Image path relative to `public/` */
  src: string;
  /**
   * Tailwind grid span classes (e.g. "row-span-2 col-span-2"). Leave empty for default 1x1.
   * Examples: "" | "col-span-2" | "row-span-2" | "row-span-2 col-span-2"
   */
  span?: string;
}

export interface Video {
  /** YouTube video ID (the part after `?v=`). For now placeholders are fine. */
  id: string;
  title_es: string;
  title_en: string;
  /**
   * Display duration (e.g. "4:32"). Optional — if both `start` and `end` are
   * set, the duration is computed from them automatically.
   */
  duration?: string;
  /** Display view count (e.g. "18.4K") */
  views: string;
  /** Thumbnail path. If empty, the YouTube thumbnail for `id` is used. */
  thumb: string;
  /**
   * Optional clip start time in seconds. When set, playback begins at this point.
   * Use this to feature a specific moment of a longer video — multiple tiles
   * can share the same `id` with different start/end ranges.
   */
  start?: number;
  /** Optional clip end time in seconds. When set, playback stops at this point. */
  end?: number;
}

export interface IgPost {
  /** Image path or external Instagram CDN URL */
  src: string;
  /** Display likes count (e.g. "1,284") */
  likes: string;
  caption_es: string;
  caption_en: string;
  /** Link to the actual IG post (optional) */
  link?: string;
}

export interface SiteConfig {
  /** Display name shown in header / footer */
  name: string;
  /** Tagline shown in footer */
  tagline_es: string;
  tagline_en: string;
  /** Booking email shown in contact section and footer */
  bookingEmail: string;
  /** Manager block in contact section */
  manager: {
    name: string;
    phone: string;
    hours_es: string;
    hours_en: string;
  };
  /** Social links */
  social: {
    instagram: string;
    youtube: string;
    spotify?: string;
    tiktok?: string;
  };
  /** Bogotá by default; used in the footer coordinate line */
  location: {
    city: string;
    country: string;
    coordinates: string;
  };
  /** Logo path relative to `public/` */
  logo: string;
}

export type AccentKey = 'mint' | 'amber' | 'crimson' | 'ice';

export interface ThemeConfig {
  accent: AccentKey;
  grain: boolean;
  spotlight: boolean;
  loader: boolean;
}

/** Translation table for all UI strings. */
export interface Translations {
  nav: { sobre: string; shows: string; galeria: string; videos: string; instagram: string; contacto: string };
  hero: {
    kicker: string;
    tag1: string;
    tag2: string;
    lead: string;
    ctaBook: string;
    ctaNext: string;
    stat1: string;
    stat2: string;
    stat3: string;
  };
  sobre: {
    number: string;
    label: string;
    heading: string;
    body: string;
    body2: string;
    role: string;
    bandLabel: string;
  };
  shows: {
    number: string;
    label: string;
    heading: string;
    ticketCta: string;
    sold: string;
    free: string;
    bookCta: string;
  };
  galeria: {
    number: string;
    label: string;
    heading: string;
    caption: string;
  };
  videos: {
    number: string;
    label: string;
    heading: string;
    sub: string;
    watch: string;
  };
  instagram: {
    number: string;
    label: string;
    heading: string;
    sub: string;
    follow: string;
  };
  contacto: {
    number: string;
    label: string;
    heading: string;
    sub: string;
    name: string;
    venue: string;
    date: string;
    message: string;
    submit: string;
    sending: string;
    sent: string;
    email: string;
    mgr: string;
    ig: string;
    yt: string;
    placeholderName: string;
    placeholderVenue: string;
    placeholderMessage: string;
  };
  footer: {
    rights: string;
    built: string;
    lang: string;
  };
  loader: {
    tuning: string;
    ready: string;
  };
}

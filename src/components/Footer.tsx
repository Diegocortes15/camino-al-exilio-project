import { Instagram, Youtube, Music2, Music } from 'lucide-react';
import type { Lang, Translations } from '@/types/content';
import { site } from '@/config/site';
import { LangSwitcher } from './ui/LangSwitcher';

interface FooterProps {
  t: Translations;
  lang: Lang;
  setLang: (l: Lang) => void;
}

export function Footer({ t, lang, setLang }: FooterProps) {
  const tagline = lang === 'es' ? site.tagline_es : site.tagline_en;
  const year = new Date().getFullYear();

  const socials = [
    { Icon: Instagram, label: 'Instagram', href: site.social.instagram },
    { Icon: Youtube, label: 'YouTube', href: site.social.youtube },
    { Icon: Music2, label: 'Spotify', href: site.social.spotify || '#' },
    { Icon: Music, label: 'TikTok', href: site.social.tiktok || '#' },
  ];

  return (
    <footer className="relative px-6 md:px-10 pt-16 pb-8 border-t border-bone/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-6">
            <div className="flex items-center gap-4 mb-4">
              <img
                src={site.logo}
                alt=""
                className="w-14 h-14 rounded-full object-cover ring-1 ring-bone/20"
              />
              <div>
                <div className="font-display text-3xl text-bone leading-none">
                  {site.name.toUpperCase()}
                </div>
                <div className="font-mono text-[10px] hairline text-dust mt-1">{tagline}</div>
              </div>
            </div>
            <p className="text-dust text-sm max-w-md">{t.footer.built}</p>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] hairline text-dust mb-3">SOCIAL</div>
            <ul className="space-y-2 font-mono text-xs">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-bone hover:accent-text transition inline-flex items-center gap-2"
                  >
                    <s.Icon size={13} /> {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] hairline text-dust mb-3">BOOKING</div>
            <a
              href={`mailto:${site.bookingEmail}`}
              className="block text-bone hover:accent-text transition text-sm font-mono"
            >
              {site.bookingEmail}
            </a>
            <div className="mt-2 text-dust text-xs font-mono">{site.manager.phone}</div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-bone/10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-mono text-[10px] hairline text-dust">
          <div>
            © {year} {site.name.toUpperCase()} · {t.footer.rights}
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full accent-bg"></span>
            {site.location.city.toUpperCase()} · {site.location.country.slice(0, 2).toUpperCase()} ·{' '}
            {site.location.coordinates}
          </div>
          <div className="flex items-center gap-3">
            <span>{t.footer.lang.toUpperCase()}</span>
            <LangSwitcher lang={lang} setLang={setLang} variant="minimal" />
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Lang, Translations } from '@/types/content';
import { site } from '@/config/site';
import { sections, type SectionKey } from '@/config/sections';
import { LangSwitcher } from './ui/LangSwitcher';

interface HeaderProps {
  t: Translations;
  lang: Lang;
  setLang: (l: Lang) => void;
  onBook: () => void;
}

export function Header({ t, lang, setLang, onBook }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', f, { passive: true });
    f();
    return () => window.removeEventListener('scroll', f);
  }, []);

  const allLinks: { id: SectionKey; label: string }[] = [
    { id: 'sobre', label: t.nav.sobre },
    { id: 'shows', label: t.nav.shows },
    { id: 'galeria', label: t.nav.galeria },
    { id: 'videos', label: t.nav.videos },
    { id: 'instagram', label: t.nav.instagram },
    { id: 'contacto', label: t.nav.contacto },
  ];
  const links = allLinks.filter((l) => sections[l.id]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-ink/85 backdrop-blur-md border-b border-bone/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-4">
        <a href="#hero" className="flex items-center gap-3 group">
          <img
            src={site.logo}
            alt={site.name}
            className="w-10 h-10 rounded-full object-cover ring-1 ring-bone/15 group-hover:ring-mint transition"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-base sm:text-lg tracking-tight whitespace-nowrap">
              {site.name.toUpperCase()}
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] hairline text-dust">
              EPK · BOOKING
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7 font-mono text-xs hairline">
          {links.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="text-dust hover:text-bone transition relative group"
            >
              <span className="accent-text opacity-60 mr-1.5">0{i + 1}</span>
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px accent-bg group-hover:w-full transition-all duration-500"></span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitcher lang={lang} setLang={setLang} />
          <button
            onClick={onBook}
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 accent-bg text-ink font-mono text-xs hairline font-semibold hover:bg-bone transition"
          >
            {t.hero.ctaBook}
            <ArrowRight size={14} strokeWidth={2.2} />
          </button>
          <button
            className="lg:hidden text-bone p-2"
            onClick={() => setOpen(!open)}
            aria-label="menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`h-px bg-bone transition-transform ${
                  open ? 'rotate-45 translate-y-[5px]' : ''
                }`}
              ></span>
              <span className={`h-px bg-bone transition-opacity ${open ? 'opacity-0' : ''}`}></span>
              <span
                className={`h-px bg-bone transition-transform ${
                  open ? '-rotate-45 -translate-y-[5px]' : ''
                }`}
              ></span>
            </div>
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 bg-ink/95 backdrop-blur-md border-b border-bone/10 ${
          open ? 'max-h-[80vh]' : 'max-h-0'
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-4 font-display text-2xl">
          {links.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-3 text-bone hover:accent-text transition"
            >
              <span className="font-mono text-xs accent-text">0{i + 1}</span>
              <span>{l.label}</span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

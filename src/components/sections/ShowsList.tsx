import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Lang, Show, Translations } from '@/types/content';
import { shows } from '@/config/shows';
import { formatShowDate } from '@/lib/date';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface ShowsListProps {
  t: Translations;
  lang: Lang;
}

export function ShowsList({ t, lang }: ShowsListProps) {
  return (
    <section
      id="shows"
      className="relative py-24 md:py-32 px-6 md:px-10 bg-ink2/40 border-y border-bone/10"
    >
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader number={t.shows.number} label={t.shows.label} heading={t.shows.heading} />

        <div className="border-t border-bone/10">
          {shows.map((s, i) => (
            <ShowCard key={`${s.date}-${s.venue}`} s={s} idx={i} lang={lang} t={t} />
          ))}
        </div>

        <Reveal
          delay={200}
          className="mt-12 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-bone/10"
        >
          <div className="font-mono text-xs hairline text-dust">{t.shows.bookCta}</div>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-5 py-3 border accent-border accent-text hover:accent-bg hover:text-ink transition font-mono text-xs hairline font-semibold"
          >
            {t.hero.ctaBook}
            <ArrowRight size={14} strokeWidth={2.2} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

interface ShowCardProps {
  s: Show;
  idx: number;
  lang: Lang;
  t: Translations;
}

function ShowCard({ s, idx, lang, t }: ShowCardProps) {
  const { d, m, y } = formatShowDate(s.date, lang);
  const note = lang === 'es' ? s.note.es : s.note.en;
  const { status } = s;
  return (
    <Reveal delay={idx * 60}>
      <a
        href={s.link}
        className={`show-row grid md:grid-cols-12 gap-4 md:gap-6 items-center py-6 md:py-7 border-b border-bone/10 ${
          status === 'sold' ? 'opacity-60' : ''
        }`}
      >
        <div className="md:col-span-2 flex items-baseline gap-2">
          <span className="font-display text-5xl md:text-6xl text-bone leading-none">{d}</span>
          <div className="flex flex-col">
            <span className="font-mono text-xs hairline accent-text">{m}</span>
            <span className="font-mono text-[10px] hairline text-dust">{y}</span>
          </div>
        </div>
        <div className="md:col-span-5">
          <div className="font-display text-2xl md:text-3xl text-bone leading-tight">{s.venue}</div>
          <div className="font-mono text-xs hairline text-dust mt-1">{s.city}</div>
        </div>
        <div className="md:col-span-3 text-bone/70 text-sm">{note}</div>
        <div className="md:col-span-2 flex items-center justify-start md:justify-end gap-3">
          {status === 'sold' && (
            <span className="font-mono text-[10px] hairline text-crimson border border-crimson/40 px-2 py-1">
              {t.shows.sold}
            </span>
          )}
          {status === 'free' && (
            <span className="font-mono text-[10px] hairline accent-text accent-border border px-2 py-1">
              {t.shows.free}
            </span>
          )}
          {status === 'tickets' && (
            <span className="font-mono text-xs hairline text-bone">{t.shows.ticketCta}</span>
          )}
          <span className="show-arrow inline-flex text-bone transition-transform">
            <ArrowUpRight size={22} strokeWidth={1.6} />
          </span>
        </div>
      </a>
    </Reveal>
  );
}

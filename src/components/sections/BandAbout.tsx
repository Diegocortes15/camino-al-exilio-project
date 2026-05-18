import { useState } from 'react';
import type { Lang, Member, Translations } from '@/types/content';
import { members } from '@/config/members';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface BandAboutProps {
  t: Translations;
  lang: Lang;
}

export function BandAbout({ t, lang }: BandAboutProps) {
  return (
    <section id="sobre" className="relative py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader
          number={t.sobre.number}
          label={t.sobre.label}
          heading={t.sobre.heading}
        />

        <div className="grid md:grid-cols-12 gap-10 mb-20">
          <Reveal className="md:col-start-4 md:col-span-9 max-w-3xl space-y-5 text-bone/85 text-base md:text-lg leading-relaxed">
            <p>{t.sobre.body}</p>
            <p className="text-dust">{t.sobre.body2}</p>
          </Reveal>
        </div>

        <Reveal>
          <div className="font-mono text-xs hairline text-dust mb-5 flex items-center gap-3">
            <span className="w-6 h-px bg-bone/30"></span>
            {t.sobre.bandLabel}
            <span className="accent-text">/ {members.length}</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-5">
          {members.map((m, i) => (
            <MemberCard key={m.name} m={m} idx={i} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface MemberCardProps {
  m: Member;
  idx: number;
  lang: Lang;
}

function MemberCard({ m, idx, lang }: MemberCardProps) {
  const [hover, setHover] = useState(false);
  return (
    <Reveal delay={idx * 80} className="member-card relative group">
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="relative aspect-[3/4] overflow-hidden bg-ink2 border border-bone/10"
      >
        <img
          src={hover ? m.photo_alt : m.photo}
          alt={m.name}
          className="member-img w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent"></div>
        <div className="absolute top-3 left-3 font-mono text-[10px] hairline accent-text">
          0{idx + 1}
        </div>
        <div className="absolute bottom-0 inset-x-0 p-4">
          <div className="font-display text-2xl md:text-3xl text-bone leading-none">{m.name}</div>
          <div className="mt-1.5 font-mono text-[10px] hairline text-dust">
            {lang === 'es' ? m.role_es : m.role_en}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

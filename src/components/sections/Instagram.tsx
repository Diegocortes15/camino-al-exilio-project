import { ArrowUpRight, Heart, Instagram as InstagramIcon } from 'lucide-react';
import type { Lang, Translations } from '@/types/content';
import { igPosts } from '@/config/instagram';
import { site } from '@/config/site';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface InstagramProps {
  t: Translations;
  lang: Lang;
}

export function Instagram({ t, lang }: InstagramProps) {
  return (
    <section id="instagram" className="relative py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader
          number={t.instagram.number}
          label={t.instagram.label}
          heading={t.instagram.heading}
          subhead={t.instagram.sub}
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {igPosts.map((p, i) => {
            const cap = lang === 'es' ? p.caption_es : p.caption_en;
            return (
              <Reveal key={`${p.src}-${i}`} delay={i * 60}>
                <a
                  href={p.link || site.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="block group"
                >
                  <div className="relative aspect-square overflow-hidden bg-ink2 border border-bone/10">
                    <img
                      src={p.src}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ filter: 'brightness(0.85)' }}
                    />
                    <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/70 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="text-center p-4">
                        <div className="font-mono text-xs hairline accent-text mb-2 inline-flex items-center gap-1.5">
                          <Heart size={14} /> {p.likes}
                        </div>
                        <div className="text-bone text-sm">{cap}</div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between font-mono text-[10px] hairline text-dust">
                    <span>@caminoalexilio</span>
                    <span className="inline-flex items-center gap-1">
                      <Heart size={11} /> {p.likes}
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={300} className="mt-10 flex justify-center">
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 border border-bone/30 text-bone font-mono text-xs hairline hover:accent-border hover:accent-text transition"
          >
            <InstagramIcon size={14} />
            {t.instagram.follow} @caminoalexilio
            <ArrowUpRight size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

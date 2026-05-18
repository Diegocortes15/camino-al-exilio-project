import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowDown, Disc3 } from 'lucide-react';
import type { Translations } from '@/types/content';
import { Reveal } from '../ui/Reveal';
import { Magnetic } from '../ui/Magnetic';

const MARQUEE_SONGS = [
  'DO I WANNA KNOW?',
  'R U MINE?',
  '505',
  'I BET YOU LOOK GOOD ON THE DANCEFLOOR',
  'ARABELLA',
  "WHY'D YOU ONLY CALL ME WHEN YOU'RE HIGH?",
  'FLUORESCENT ADOLESCENT',
  'BODY PAINT',
  'FROM THE RITZ TO THE RUBBLE',
];

interface HeroProps {
  t: Translations;
  onBook: () => void;
}

export function Hero({ t, onBook }: HeroProps) {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const f = (e: MouseEvent) => {
      if (!imgRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 12;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      imgRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.05)`;
    };
    window.addEventListener('mousemove', f);
    return () => window.removeEventListener('mousemove', f);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] pt-24 md:pt-28 pb-12 overflow-hidden panels"
    >
      {/* parallax background image */}
      <div className="absolute inset-0 -z-0 opacity-25">
        <img
          ref={imgRef}
          src="/assets/band_playing.jpg"
          alt=""
          className="w-full h-full object-cover transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-transparent to-ink/60"></div>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10 h-full flex flex-col justify-between gap-10">
        <Reveal>
          <div className="flex items-center gap-4 font-mono text-xs hairline text-dust">
            <span className="w-8 h-px accent-bg"></span>
            <span>{t.hero.kicker}</span>
          </div>
        </Reveal>

        <div className="flex-1 flex flex-col justify-center">
          <h1 className="font-display leading-[0.82] text-bone">
            <Reveal
              as="span"
              delay={80}
              className="block text-[19vw] md:text-[14vw] lg:text-[12.5vw]"
            >
              CAMINO
            </Reveal>
            <Reveal
              as="span"
              delay={180}
              className="block text-[19vw] md:text-[14vw] lg:text-[12.5vw] accent-text accent-glow-text"
            >
              AL EXILIO<span className="text-bone">.</span>
            </Reveal>
          </h1>

          <div className="mt-8 grid md:grid-cols-12 gap-6 md:gap-10 items-start">
            <Reveal delay={280} className="md:col-span-7 lg:col-span-6">
              <p className="text-bone/80 text-base md:text-lg leading-relaxed max-w-xl">
                <span className="font-display text-bone text-2xl md:text-3xl mr-1">
                  {t.hero.tag1}
                </span>{' '}
                <span className="font-display accent-text text-2xl md:text-3xl">
                  {t.hero.tag2}
                </span>
              </p>
              <p className="mt-5 text-dust text-sm md:text-base leading-relaxed max-w-lg">
                {t.hero.lead}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <button
                    onClick={onBook}
                    className="inline-flex items-center gap-3 px-7 py-4 accent-bg text-ink font-mono text-xs hairline font-semibold accent-glow hover:bg-bone transition"
                  >
                    {t.hero.ctaBook}
                    <ArrowRight size={16} strokeWidth={2.2} />
                  </button>
                </Magnetic>
                <Magnetic strength={26}>
                  <a
                    href="#shows"
                    className="inline-flex items-center gap-3 px-7 py-4 border border-bone/30 text-bone font-mono text-xs hairline font-semibold hover:border-bone hover:bg-bone/5 transition"
                  >
                    {t.hero.ctaNext}
                    <ArrowDown size={16} strokeWidth={2.2} />
                  </a>
                </Magnetic>
              </div>
            </Reveal>

            <Reveal delay={400} className="md:col-span-5 lg:col-span-6 md:justify-self-end w-full">
              <div className="grid grid-cols-3 gap-3 md:gap-6 md:max-w-md md:ml-auto border-t border-bone/10 pt-6">
                {[
                  { n: '48+', l: t.hero.stat1 },
                  { n: '6', l: t.hero.stat2 },
                  { n: '90', l: t.hero.stat3 },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="font-display text-4xl md:text-5xl text-bone leading-none">
                      {s.n}
                    </div>
                    <div className="mt-2 font-mono text-[10px] hairline text-dust leading-tight">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-between font-mono text-[10px] hairline text-dust">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full accent-bg animate-pulse"></span>
            CAE · LIVE / BOOK NOW
          </span>
          <span className="flex items-center gap-2">
            SCROLL{' '}
            <span className="inline-block w-12 h-px bg-bone/30 relative overflow-hidden">
              <span className="absolute inset-y-0 left-0 w-1/3 accent-bg animate-marquee-fast"></span>
            </span>
          </span>
        </div>
      </div>

      {/* marquee */}
      <div className="absolute bottom-0 inset-x-0 border-t border-bone/10 bg-ink/60 backdrop-blur-sm overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap font-display text-2xl md:text-3xl py-3">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            MARQUEE_SONGS.map((s, i) => (
              <span key={`${k}-${i}`} className="px-6 flex items-center gap-6 text-bone/70">
                {s}
                <span className="accent-text inline-flex">
                  <Disc3 size={20} strokeWidth={1.6} />
                </span>
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}

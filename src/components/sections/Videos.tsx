import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, Youtube } from 'lucide-react';
import type { Lang, Translations, Video } from '@/types/content';
import { videos } from '@/config/videos';
import { site } from '@/config/site';
import { loadYouTubeApi, type YTPlayer } from '@/lib/youtube';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const DURATION_FALLBACK = '—';

function formatSeconds(total: number): string {
  const safe = Math.max(0, Math.floor(total));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function displayDuration(v: Video): string {
  if (typeof v.start === 'number' && typeof v.end === 'number' && v.end > v.start) {
    return formatSeconds(v.end - v.start);
  }
  return v.duration?.trim() || DURATION_FALLBACK;
}

interface VideosProps {
  t: Translations;
  lang: Lang;
}

export function Videos({ t, lang }: VideosProps) {
  const [active, setActive] = useState<string | null>(null);

  if (videos.length === 0) return null;

  const [primary, ...rest] = videos;

  return (
    <section
      id="videos"
      className="relative py-24 md:py-32 px-6 md:px-10 bg-ink2/40 border-y border-bone/10"
    >
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader
          number={t.videos.number}
          label={t.videos.label}
          heading={t.videos.heading}
          subhead={t.videos.sub}
        />

        <div className="grid md:grid-cols-12 gap-4 md:gap-6">
          <VideoTile v={primary} large lang={lang} idx={0} active={active} setActive={setActive} />
          <div className="md:col-span-5 flex flex-col gap-4 md:gap-6">
            {rest.slice(0, 2).map((v, i) => (
              <VideoTile
                key={v.id}
                v={v}
                lang={lang}
                idx={i + 1}
                active={active}
                setActive={setActive}
              />
            ))}
          </div>
        </div>

        <Reveal
          delay={300}
          className="mt-10 flex items-center justify-between font-mono text-xs hairline text-dust"
        >
          <span className="inline-flex items-center gap-2">
            <Youtube size={14} /> youtube.com/@CaminoAlExilio
          </span>
          <a
            href={site.social.youtube}
            target="_blank"
            rel="noreferrer"
            className="accent-text hover:text-bone transition inline-flex items-center gap-2"
          >
            {t.videos.watch} <ArrowUpRight size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

interface VideoTileProps {
  v: Video;
  large?: boolean;
  lang: Lang;
  idx: number;
  active: string | null;
  setActive: (id: string | null) => void;
}

function VideoTile({ v, large, lang, idx, active, setActive }: VideoTileProps) {
  const title = lang === 'es' ? v.title_es : v.title_en;
  // Use a composite key so multiple tiles from the same video are independent
  const tileKey = `${v.id}:${v.start ?? 0}:${v.end ?? 0}`;
  const playing = active === tileKey;
  const thumb = v.thumb || `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;

  const playerHostRef = useRef<HTMLDivElement | null>(null);

  // Attach a YouTube IFrame Player whenever this tile is the active one. The
  // YT API replaces the host div with its own iframe, so we use a stable
  // container that React owns. The player reports state changes via
  // `onStateChange`; we reset to the thumbnail on ENDED (which YouTube emits
  // both when reaching the URL's `end` parameter and at natural video end).
  useEffect(() => {
    if (!playing || !playerHostRef.current) return;
    let player: YTPlayer | null = null;
    let cancelled = false;

    loadYouTubeApi().then((YT) => {
      if (cancelled || !playerHostRef.current) return;
      const slot = document.createElement('div');
      slot.style.width = '100%';
      slot.style.height = '100%';
      playerHostRef.current.appendChild(slot);

      player = new YT.Player(slot, {
        videoId: v.id,
        host: 'https://www.youtube-nocookie.com',
        playerVars: {
          autoplay: 1,
          rel: 0,
          modestbranding: 1,
          start: v.start,
          end: v.end,
        },
        events: {
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.ENDED) setActive(null);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      try {
        player?.destroy();
      } catch {
        /* iframe may already be gone — safe to ignore */
      }
    };
  }, [playing, v.id, v.start, v.end, setActive]);

  return (
    <Reveal delay={idx * 100} className={large ? 'md:col-span-7' : ''}>
      <div
        className="relative overflow-hidden bg-ink border border-bone/10 group cursor-pointer aspect-video"
        onClick={() => setActive(playing ? null : tileKey)}
      >
        <img
          src={thumb}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ filter: 'brightness(0.7) contrast(1.05)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/30 to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={`relative flex items-center justify-center ${
              large ? 'w-20 h-20 md:w-24 md:h-24' : 'w-14 h-14'
            } rounded-full border-2 accent-border bg-ink/40 backdrop-blur group-hover:accent-bg transition`}
          >
            <span className="absolute inset-0 rounded-full accent-border border-2 animate-ping opacity-30"></span>
            <Play
              size={large ? 30 : 20}
              strokeWidth={2}
              className="accent-text group-hover:text-ink transition"
            />
          </div>
        </div>
        <div className="absolute top-3 left-3 font-mono text-[10px] hairline bg-ink/70 backdrop-blur px-2 py-1 text-bone flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-crimson"></span>
          LIVE
        </div>
        <div className="absolute top-3 right-3 font-mono text-[10px] hairline bg-ink/70 backdrop-blur px-2 py-1 text-bone">
          {displayDuration(v)}
        </div>
        <div className="absolute bottom-0 inset-x-0 p-4 md:p-5">
          <div
            className={`font-display text-bone leading-tight ${
              large ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'
            }`}
          >
            {title}
          </div>
          <div className="mt-1.5 font-mono text-[10px] hairline text-dust flex items-center gap-3">
            <span>YOUTUBE</span>
            <span>·</span>
            <span>{v.views} VIEWS</span>
          </div>
        </div>
        {playing && (
          <div
            ref={playerHostRef}
            className="absolute inset-0 w-full h-full bg-ink animate-fade-in"
            aria-label={title}
          />
        )}
      </div>
    </Reveal>
  );
}

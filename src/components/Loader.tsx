import { useEffect, useState } from 'react';
import type { Translations } from '@/types/content';

interface LoaderProps {
  t: Translations;
  onDone: () => void;
}

export function Loader({ t, onDone }: LoaderProps) {
  const [pct, setPct] = useState(0);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const dur = 1500;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 2.4);
      setPct(Math.floor(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setHide(true);
          setTimeout(onDone, 700);
        }, 300);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center transition-all duration-700 ${
        hide ? 'opacity-0 pointer-events-none' : ''
      }`}
    >
      <div className="panels absolute inset-0 opacity-50"></div>
      <div className="relative flex flex-col items-center gap-8">
        <div className="font-mono text-xs hairline text-dust opacity-70">CAE · BOGOTÁ · 2026</div>
        <div className="font-display text-[18vw] md:text-[10vw] leading-[0.85] text-bone accent-glow-text">
          {pct.toString().padStart(3, '0')}
        </div>
        <div className="w-[60vw] max-w-[420px] h-px bg-bone/10 overflow-hidden">
          <div
            className="h-full accent-bg origin-left"
            style={{ transform: `scaleX(${pct / 100})` }}
          ></div>
        </div>
        <div className="font-mono text-xs hairline text-dust flex items-center gap-3">
          <span className="w-2 h-2 rounded-full accent-bg animate-pulse"></span>
          <span>{pct < 100 ? t.loader.tuning : t.loader.ready}</span>
        </div>
      </div>
    </div>
  );
}

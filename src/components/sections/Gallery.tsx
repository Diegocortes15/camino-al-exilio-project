import { useEffect, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import type { Translations } from '@/types/content';
import { gallery } from '@/config/gallery';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface GalleryProps {
  t: Translations;
}

export function Gallery({ t }: GalleryProps) {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section id="galeria" className="relative py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader
          number={t.galeria.number}
          label={t.galeria.label}
          heading={t.galeria.heading}
          subhead={t.galeria.caption}
        />

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {gallery.map((g, i) => (
            <Reveal
              key={`${g.src}-${i}`}
              delay={i * 50}
              className={`relative overflow-hidden bg-ink2 border border-bone/10 group ${g.span ?? ''}`}
            >
              <img
                src={g.src}
                alt=""
                onClick={() => setOpen(g.src)}
                className="gal-item w-full h-full object-cover cursor-zoom-in"
              />
              <div className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-ink/60 backdrop-blur flex items-center justify-center text-bone opacity-0 group-hover:opacity-100 transition pointer-events-none">
                <ZoomIn size={14} />
              </div>
              <div className="absolute top-2 left-2 font-mono text-[10px] hairline text-bone/70 bg-ink/40 backdrop-blur px-2 py-0.5">
                IMG_{String(i + 1).padStart(3, '0')}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[80] bg-ink/95 backdrop-blur-md flex items-center justify-center p-6 animate-fade-in"
          onClick={() => setOpen(null)}
        >
          <img src={open} alt="" className="max-w-full max-h-[90vh] object-contain" />
          <button
            onClick={(e) => {
              e.stopPropagation();
              setOpen(null);
            }}
            className="absolute top-6 right-6 text-bone font-mono text-xs hairline border border-bone/30 px-3 py-2 hover:bg-bone hover:text-ink transition inline-flex items-center gap-2"
          >
            CLOSE <X size={14} strokeWidth={2.2} />
          </button>
        </div>
      )}
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Settings2, X } from 'lucide-react';
import type { AccentKey, ThemeConfig } from '@/types/content';
import { ACCENT_PRESETS } from '@/config/theme';

interface TweaksPanelProps {
  tweaks: ThemeConfig;
  setTweak: <K extends keyof ThemeConfig>(key: K, value: ThemeConfig[K]) => void;
}

/**
 * Dev-only floating panel. Renders only when `import.meta.env.DEV` is true,
 * so it is fully tree-shaken from production builds.
 */
export function TweaksPanel({ tweaks, setTweak }: TweaksPanelProps) {
  const [open, setOpen] = useState(false);

  if (!import.meta.env.DEV) return null;

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open dev tweaks"
        className="fixed bottom-6 left-6 z-[90] w-11 h-11 rounded-full bg-ink2/90 backdrop-blur border border-bone/15 text-bone hover:accent-text hover:accent-border transition flex items-center justify-center"
      >
        <Settings2 size={16} strokeWidth={1.8} />
      </button>

      {open && (
        <aside className="fixed bottom-20 left-6 z-[90] w-72 bg-ink2/95 backdrop-blur-xl border border-bone/15 rounded-xl shadow-2xl text-bone font-mono">
          <header className="flex items-center justify-between px-4 py-3 border-b border-bone/10">
            <span className="text-xs hairline accent-text">TWEAKS · DEV</span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close panel"
              className="text-dust hover:text-bone transition"
            >
              <X size={14} />
            </button>
          </header>

          <div className="p-4 space-y-5 text-xs">
            <Section label="Accent">
              <div className="flex items-center gap-2">
                {(Object.keys(ACCENT_PRESETS) as AccentKey[]).map((k) => {
                  const p = ACCENT_PRESETS[k];
                  const active = tweaks.accent === k;
                  return (
                    <button
                      key={k}
                      onClick={() => setTweak('accent', k)}
                      aria-label={k}
                      className={`w-7 h-7 rounded-full border-2 transition ${
                        active ? 'border-bone scale-110' : 'border-bone/15 hover:border-bone/40'
                      }`}
                      style={{ background: p.hex }}
                    />
                  );
                })}
              </div>
            </Section>

            <Section label="Effects">
              <Toggle
                label="Spotlight cursor"
                value={tweaks.spotlight}
                onChange={(v) => setTweak('spotlight', v)}
              />
              <Toggle
                label="Film grain"
                value={tweaks.grain}
                onChange={(v) => setTweak('grain', v)}
              />
              <Toggle
                label="Boot loader"
                value={tweaks.loader}
                onChange={(v) => setTweak('loader', v)}
              />
            </Section>
          </div>
        </aside>
      )}
    </>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <div className="text-[10px] hairline text-dust">{label}</div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Toggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  // Stable id so the click target works with the label
  const [id] = useState(() => `tw-${Math.random().toString(36).slice(2, 8)}`);
  useEffect(() => () => undefined, []);
  return (
    <label htmlFor={id} className="flex items-center justify-between cursor-pointer">
      <span className="text-bone/80">{label}</span>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={value}
        onClick={() => onChange(!value)}
        className={`relative w-9 h-5 rounded-full transition ${
          value ? 'accent-bg' : 'bg-bone/15'
        }`}
      >
        <span
          className={`absolute top-0.5 w-4 h-4 rounded-full bg-ink transition ${
            value ? 'left-[18px]' : 'left-0.5'
          }`}
        />
      </button>
    </label>
  );
}

import { Fragment } from 'react';
import type { Lang } from '@/types/content';

interface LangSwitcherProps {
  lang: Lang;
  setLang: (l: Lang) => void;
  variant?: 'pill' | 'minimal';
}

const LANGS: Lang[] = ['es', 'en'];

export function LangSwitcher({ lang, setLang, variant = 'pill' }: LangSwitcherProps) {
  if (variant === 'minimal') {
    return (
      <div className="font-mono text-[10px] hairline inline-flex w-fit items-center gap-1.5 text-dust">
        {LANGS.map((l, i) => (
          <Fragment key={l}>
            {i > 0 && <span className="text-bone/20">/</span>}
            <button
              onClick={() => setLang(l)}
              className={`transition ${lang === l ? 'accent-text' : 'text-dust hover:text-bone'}`}
            >
              {l.toUpperCase()}
            </button>
          </Fragment>
        ))}
      </div>
    );
  }
  return (
    <div className="font-mono text-xs hairline inline-flex w-fit items-center border border-bone/15 rounded-full p-0.5">
      {LANGS.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-2 py-1.5 rounded-full leading-none transition ${
            lang === l ? 'accent-bg text-ink' : 'text-dust hover:text-bone'
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

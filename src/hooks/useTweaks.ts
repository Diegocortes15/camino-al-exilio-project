import { useCallback, useState } from 'react';
import type { ThemeConfig } from '@/types/content';

const STORAGE_KEY = 'cae:tweaks';

function loadInitial(defaults: ThemeConfig): ThemeConfig {
  // Only persist in dev — production should always use the configured defaults.
  if (!import.meta.env.DEV) return defaults;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    return { ...defaults, ...(JSON.parse(raw) as Partial<ThemeConfig>) };
  } catch {
    return defaults;
  }
}

export function useTweaks(defaults: ThemeConfig) {
  const [state, setState] = useState<ThemeConfig>(() => loadInitial(defaults));

  const setTweak = useCallback(
    <K extends keyof ThemeConfig>(key: K, value: ThemeConfig[K]) => {
      setState((prev) => {
        const next = { ...prev, [key]: value };
        if (import.meta.env.DEV) {
          try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
          } catch {
            /* ignore */
          }
        }
        return next;
      });
    },
    [],
  );

  return [state, setTweak] as const;
}

/**
 * Tiny wrapper around the YouTube IFrame Player API. The API script is loaded
 * lazily (the first time `loadYouTubeApi()` is called) so visitors who never
 * click play don't pay the cost.
 *
 * The official API is the only reliable way to detect when YouTube reaches
 * the URL's `end` parameter or the natural end of a video — `setTimeout`
 * desyncs as soon as the user seeks or buffers.
 */

interface YTStateChangeEvent {
  data: number;
}

export interface YTPlayer {
  destroy: () => void;
}

interface YTPlayerConfig {
  videoId?: string;
  host?: string;
  playerVars?: {
    autoplay?: 0 | 1;
    rel?: 0 | 1;
    modestbranding?: 0 | 1;
    start?: number;
    end?: number;
  };
  events?: {
    onStateChange?: (e: YTStateChangeEvent) => void;
    onReady?: () => void;
  };
}

export interface YTApi {
  Player: new (element: HTMLElement | string, config: YTPlayerConfig) => YTPlayer;
  PlayerState: {
    UNSTARTED: -1;
    ENDED: 0;
    PLAYING: 1;
    PAUSED: 2;
    BUFFERING: 3;
    CUED: 5;
  };
}

declare global {
  interface Window {
    YT?: YTApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTApi> | null = null;

export function loadYouTubeApi(): Promise<YTApi> {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve) => {
    if (window.YT?.Player) {
      resolve(window.YT);
      return;
    }
    if (!document.querySelector('script[data-yt-api]')) {
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.async = true;
      s.dataset.ytApi = '1';
      document.head.appendChild(s);
    }
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      if (window.YT?.Player) resolve(window.YT);
    };
  });
  return apiPromise;
}

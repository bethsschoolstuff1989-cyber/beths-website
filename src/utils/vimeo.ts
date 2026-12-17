export interface VimeoPlayerInstance {
  ready: () => Promise<void>;
  play: () => Promise<void>;
  pause: () => Promise<void>;
  setMuted: (muted: boolean) => Promise<boolean>;
  setVolume: (volume: number) => Promise<number>;
  setLoop: (loop: boolean) => Promise<boolean>;
}

declare global {
  interface Window {
    Vimeo?: {
      Player: new (element: HTMLIFrameElement) => VimeoPlayerInstance;
    };
  }
}

const VIMEO_PLAYER_SCRIPT_SRC = 'https://player.vimeo.com/api/player.js';

export function loadVimeoPlayerScript(onReady: () => void): () => void {
  if (window.Vimeo) {
    onReady();
    return () => {};
  }

  let script = document.querySelector<HTMLScriptElement>(
    `script[src="${VIMEO_PLAYER_SCRIPT_SRC}"]`
  );
  if (!script) {
    script = document.createElement('script');
    script.src = VIMEO_PLAYER_SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }

  script.addEventListener('load', onReady);
  return () => {
    script?.removeEventListener('load', onReady);
  };
}

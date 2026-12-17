import { useEffect, useRef, useState } from 'react';
import { VimeoPlayerInstance, loadVimeoPlayerScript } from '../utils/vimeo';

interface ScrollTriggeredVimeoEmbedProps {
  id: string;
  src: string;
  title: string;
  paddingClass: string;
  preferAudio?: boolean;
}

export function ScrollTriggeredVimeoEmbed({
  id,
  src,
  title,
  paddingClass,
  preferAudio = false,
}: ScrollTriggeredVimeoEmbedProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const playerRef = useRef<VimeoPlayerInstance | null>(null);
  const isVisibleRef = useRef(false);
  const [inView, setInView] = useState(false);
  const [playState, setPlayState] = useState<'idle' | 'playing' | 'paused'>('idle');

  useEffect(() => {
    let cancelled = false;

    const syncPlayback = async (shouldPlay: boolean) => {
      const player = playerRef.current;
      if (!player || cancelled) return;

      try {
        if (shouldPlay) {
          await player.setLoop(true);
          if (preferAudio) {
            try {
              await player.setMuted(false);
              await player.setVolume(1);
              await player.play();
            } catch {
              // Fall back to muted autoplay if browser blocks unmuted playback
              await player.setMuted(true);
              await player.play();
            }
          } else {
            await player.setMuted(true);
            await player.play();
          }
        } else {
          await player.pause();
        }
      } catch {
        // Ignore player state errors if third-party iframe is restricted
      }
    };

    const initPlayer = () => {
      if (cancelled || !window.Vimeo || !iframeRef.current) return;
      try {
        const player = new window.Vimeo.Player(iframeRef.current);
        playerRef.current = player;
        player
          .ready()
          .then(() => {
            if (!cancelled && isVisibleRef.current) {
              void syncPlayback(true);
            }
          })
          .catch(() => {
            // Ignore player readiness errors in restricted environments
          });
      } catch {
        // Ignore initialization errors if third-party script is blocked
      }
    };

    const cleanupScript = loadVimeoPlayerScript(initPlayer);

    const target = containerRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visible = entry.isIntersecting;
        isVisibleRef.current = visible;
        setInView(visible);
        setPlayState((prev) => {
          if (visible) return 'playing';
          return prev === 'playing' ? 'paused' : prev;
        });
        void syncPlayback(visible);
      },
      { threshold: 0.25 }
    );

    if (target) {
      observer.observe(target);
    }

    return () => {
      cancelled = true;
      observer.disconnect();
      cleanupScript();
      const player = playerRef.current;
      if (player) {
        player.pause().catch(() => {});
      }
    };
  }, [preferAudio]);

  return (
    <div
      ref={containerRef}
      data-video-id={id}
      data-in-view={inView ? 'true' : 'false'}
      data-play-state={playState}
      data-prefer-audio={preferAudio ? 'true' : 'false'}
      className={`relative w-full ${paddingClass} bg-[#252525] overflow-hidden`}
    >
      <iframe
        ref={iframeRef}
        src={src}
        title={title}
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="absolute inset-0 w-full h-full border-0"
      />
    </div>
  );
}

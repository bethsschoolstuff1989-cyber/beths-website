import { useEffect, useRef } from 'react';
import { NDP_PROJECT_SECTIONS } from '../utils/navigation';
import { loadVimeoPlayerScript } from '../utils/vimeo';
import { ScrollTriggeredVimeoEmbed } from './ScrollTriggeredVimeoEmbed';

interface AutoplayMutedVimeoEmbedProps {
  id: string;
  src: string;
  title: string;
  paddingClass: string;
}

function AutoplayMutedVimeoEmbed({
  id,
  src,
  title,
  paddingClass,
}: AutoplayMutedVimeoEmbedProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    const initPlayer = () => {
      if (cancelled || !window.Vimeo || !iframeRef.current) return;
      try {
        const player = new window.Vimeo.Player(iframeRef.current);
        player
          .ready()
          .then(() => Promise.all([player.setMuted(true), player.setLoop(true)]))
          .then(() => player.play())
          .catch(() => {
            // Ignore autoplay/security restrictions inside headless environments
          });
      } catch {
        // Ignore initialization errors if third-party script is blocked
      }
    };

    const cleanup = loadVimeoPlayerScript(initPlayer);
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <div
      data-video-id={id}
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

export function NdpProjectPage() {
  return (
    <main className="portfolio-canvas relative w-full overflow-x-hidden bg-[#252525]">
      {NDP_PROJECT_SECTIONS.map((section) => {
        if (section.type === 'vimeo') {
          if (section.mode === 'autoplay-muted') {
            return (
              <section key={section.id} id={section.id} className="relative w-full bg-[#252525]">
                <AutoplayMutedVimeoEmbed
                  id={section.id}
                  src={section.src}
                  title={section.title}
                  paddingClass={section.paddingClass}
                />
              </section>
            );
          }

          return (
            <section key={section.id} id={section.id} className="relative w-full bg-[#252525]">
              <ScrollTriggeredVimeoEmbed
                id={section.id}
                src={section.src}
                title={section.title}
                paddingClass={section.paddingClass}
                preferAudio={section.mode === 'scroll-audio'}
              />
            </section>
          );
        }

        return (
          <section key={section.id} id={section.id} className="relative w-full">
            <img
              src={section.src}
              alt={section.alt}
              width={section.width}
              height={section.height}
              referrerPolicy="no-referrer"
              draggable={false}
              className="block w-full h-auto select-none"
            />
          </section>
        );
      })}
    </main>
  );
}

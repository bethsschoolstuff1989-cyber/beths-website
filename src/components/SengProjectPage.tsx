import { useEffect, useRef } from 'react';
import { SENG_PROJECT_SECTIONS } from '../utils/navigation';
import { loadVimeoPlayerScript } from '../utils/vimeo';

export function SengProjectPage() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    let cancelled = false;

    const initPlayer = () => {
      if (cancelled || !window.Vimeo || !iframeRef.current) return;
      try {
        const player = new window.Vimeo.Player(iframeRef.current);
        player
          .ready()
          .then(async () => {
            if (cancelled) return;
            await player.setMuted(true);
            await player.setLoop(true);
            await player.play();
          })
          .catch(() => {
            // Ignore autoplay restriction errors in sandboxed browsers
          });
      } catch {
        // Ignore player initialization errors if third-party script is blocked
      }
    };

    const cleanup = loadVimeoPlayerScript(initPlayer);
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <main className="portfolio-canvas relative w-full overflow-x-hidden bg-[#252525]">
      {SENG_PROJECT_SECTIONS.map((section) => (
        <section key={section.id} id={section.id} className="relative w-full bg-[#252525]">
          {section.type === 'vimeo' ? (
            <div className="relative w-full pt-[62.46%] bg-[#252525] overflow-hidden">
              <iframe
                ref={iframeRef}
                src={section.src}
                title={section.title}
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          ) : (
            <img
              src={section.src}
              alt={section.alt}
              width={section.width}
              height={section.height}
              referrerPolicy="no-referrer"
              draggable={false}
              className="block w-full h-auto select-none"
            />
          )}
        </section>
      ))}
    </main>
  );
}

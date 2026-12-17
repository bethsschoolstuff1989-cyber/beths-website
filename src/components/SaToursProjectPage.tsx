import { useEffect, useRef } from 'react';
import { SA_TOURS_PROJECT_SECTIONS } from '../utils/navigation';

export function SaToursProjectPage() {
  const storiesVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = storiesVideoRef.current;
    if (!video) return;

    video.muted = true;
    const ensurePlaying = () => {
      if (video.paused) {
        video.play().catch(() => {
          // Ignore autoplay promise rejections in restricted environments
        });
      }
    };

    ensurePlaying();
    video.addEventListener('canplay', ensurePlaying);
    return () => {
      video.removeEventListener('canplay', ensurePlaying);
    };
  }, []);

  return (
    <main className="portfolio-canvas relative w-full overflow-x-hidden bg-[#252525]">
      {SA_TOURS_PROJECT_SECTIONS.map((section) => (
        <section key={section.id} id={section.id} className="relative w-full bg-[#252525]">
          {section.type === 'video' ? (
            <video
              ref={storiesVideoRef}
              src={section.src}
              width={section.width}
              height={section.height}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label={section.alt}
              className="block w-full h-auto aspect-[1920/720] object-cover select-none pointer-events-none"
            />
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

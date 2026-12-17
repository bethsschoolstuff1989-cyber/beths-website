import { TIGER_BALM_PROJECT_SECTIONS } from '../utils/navigation';

export function TigerBalmProjectPage() {
  return (
    <main className="portfolio-canvas relative w-full overflow-x-hidden bg-[#252525]">
      {TIGER_BALM_PROJECT_SECTIONS.map((section) => {
        if (section.type === 'iframe') {
          return (
            <section key={section.id} id={section.id} className="relative w-full">
              <iframe
                src={section.src}
                title={section.title}
                allowFullScreen
                allow="autoplay; fullscreen; clipboard-write"
                scrolling="no"
                className="block w-full h-[400px] border border-[lightgray]"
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

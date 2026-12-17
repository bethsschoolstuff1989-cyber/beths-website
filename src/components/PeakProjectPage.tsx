import { PEAK_PROJECT_SECTIONS } from '../utils/navigation';

export function PeakProjectPage() {
  return (
    <main className="portfolio-canvas relative w-full overflow-x-hidden bg-[#252525]">
      {PEAK_PROJECT_SECTIONS.map((section) => (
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
      ))}
    </main>
  );
}

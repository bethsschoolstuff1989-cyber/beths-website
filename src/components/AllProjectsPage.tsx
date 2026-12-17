import {
  ALL_PROJECTS_PAGE,
  NAV_ITEMS,
  PORTFOLIO_CANVAS_WIDTH,
} from '../utils/navigation';

export function AllProjectsPage() {
  return (
    <main className="portfolio-canvas relative w-full overflow-x-hidden bg-[#252525]">
      <section className="relative w-full">
        <img
          src={ALL_PROJECTS_PAGE.src}
          alt={ALL_PROJECTS_PAGE.alt}
          width={ALL_PROJECTS_PAGE.width}
          height={ALL_PROJECTS_PAGE.height}
          referrerPolicy="no-referrer"
          draggable={false}
          className="block w-full h-auto select-none"
        />
        {/* Mask baked-in static navbar glyphs so sticky nav is cleanly authoritative */}
        {NAV_ITEMS.map((item) => (
          <div
            key={item.id}
            aria-hidden="true"
            className="pointer-events-none absolute bg-[#252525]"
            style={{
              left: `${((item.leftPx - 2) / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
              top: `${(44 / ALL_PROJECTS_PAGE.height) * 100}%`,
              width: `${((item.maskWidthPx + 4) / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
              height: `${(22 / ALL_PROJECTS_PAGE.height) * 100}%`,
            }}
          />
        ))}
      </section>
    </main>
  );
}

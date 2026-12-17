import {
  ALL_PROJECTS_PAGE,
  CPF_CARD_HOTSPOTS,
  CPF_PROJECT_PATH,
  NAV_ITEMS,
  NDP_CARD_HOTSPOTS,
  NDP_PROJECT_PATH,
  PEAK_CARD_HOTSPOTS,
  PEAK_PROJECT_PATH,
  PORTFOLIO_CANVAS_WIDTH,
  SA_TOURS_CARD_HOTSPOTS,
  SA_TOURS_PROJECT_PATH,
  SENG_CARD_HOTSPOTS,
  SENG_PROJECT_PATH,
  TIGER_BALM_CARD_HOTSPOTS,
  TIGER_BALM_PROJECT_PATH,
} from '../utils/navigation';

interface AllProjectsPageProps {
  onOpenPeak: () => void;
  onOpenTigerBalm: () => void;
  onOpenNdp: () => void;
  onOpenSaTours: () => void;
  onOpenSeng: () => void;
  onOpenCpf: () => void;
}

export function AllProjectsPage({
  onOpenPeak,
  onOpenTigerBalm,
  onOpenNdp,
  onOpenSaTours,
  onOpenSeng,
  onOpenCpf,
}: AllProjectsPageProps) {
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
        {/* Clickable Peak Editorial Guide card */}
        <a
          href={PEAK_PROJECT_PATH}
          aria-label="Open Peak Editorial Guide project"
          onClick={(e) => {
            e.preventDefault();
            onOpenPeak();
          }}
          className="portfolio-card-link absolute cursor-pointer"
          style={{
            left: `${(PEAK_CARD_HOTSPOTS.allProjects.leftPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(PEAK_CARD_HOTSPOTS.allProjects.topPx / ALL_PROJECTS_PAGE.height) * 100}%`,
            width: `${(PEAK_CARD_HOTSPOTS.allProjects.widthPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(PEAK_CARD_HOTSPOTS.allProjects.heightPx / ALL_PROJECTS_PAGE.height) * 100}%`,
          }}
        />
        {/* Clickable Tiger Balm x Haw Par Villa Editorial card */}
        <a
          href={TIGER_BALM_PROJECT_PATH}
          aria-label="Open Tiger Balm x Haw Par Villa Editorial project"
          onClick={(e) => {
            e.preventDefault();
            onOpenTigerBalm();
          }}
          className="portfolio-card-link absolute cursor-pointer"
          style={{
            left: `${(TIGER_BALM_CARD_HOTSPOTS.allProjects.leftPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(TIGER_BALM_CARD_HOTSPOTS.allProjects.topPx / ALL_PROJECTS_PAGE.height) * 100}%`,
            width: `${(TIGER_BALM_CARD_HOTSPOTS.allProjects.widthPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(TIGER_BALM_CARD_HOTSPOTS.allProjects.heightPx / ALL_PROJECTS_PAGE.height) * 100}%`,
          }}
        />
        {/* Clickable National Day Parade 2026 card */}
        <a
          href={NDP_PROJECT_PATH}
          aria-label="Open National Day Parade 2026 project"
          onClick={(e) => {
            e.preventDefault();
            onOpenNdp();
          }}
          className="portfolio-card-link absolute cursor-pointer"
          style={{
            left: `${(NDP_CARD_HOTSPOTS.allProjects.leftPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(NDP_CARD_HOTSPOTS.allProjects.topPx / ALL_PROJECTS_PAGE.height) * 100}%`,
            width: `${(NDP_CARD_HOTSPOTS.allProjects.widthPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(NDP_CARD_HOTSPOTS.allProjects.heightPx / ALL_PROJECTS_PAGE.height) * 100}%`,
          }}
        />
        {/* Clickable CPF Scam Awareness card */}
        <a
          href={CPF_PROJECT_PATH}
          aria-label="Open CPF Scam Awareness project"
          onClick={(e) => {
            e.preventDefault();
            onOpenCpf();
          }}
          className="portfolio-card-link absolute cursor-pointer"
          style={{
            left: `${(CPF_CARD_HOTSPOTS.allProjects.leftPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(CPF_CARD_HOTSPOTS.allProjects.topPx / ALL_PROJECTS_PAGE.height) * 100}%`,
            width: `${(CPF_CARD_HOTSPOTS.allProjects.widthPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(CPF_CARD_HOTSPOTS.allProjects.heightPx / ALL_PROJECTS_PAGE.height) * 100}%`,
          }}
        />
        {/* Clickable SA Tours Social Media card */}
        <a
          href={SA_TOURS_PROJECT_PATH}
          aria-label="Open SA Tours Social Media project"
          onClick={(e) => {
            e.preventDefault();
            onOpenSaTours();
          }}
          className="portfolio-card-link absolute cursor-pointer"
          style={{
            left: `${(SA_TOURS_CARD_HOTSPOTS.allProjects.leftPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(SA_TOURS_CARD_HOTSPOTS.allProjects.topPx / ALL_PROJECTS_PAGE.height) * 100}%`,
            width: `${(SA_TOURS_CARD_HOTSPOTS.allProjects.widthPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(SA_TOURS_CARD_HOTSPOTS.allProjects.heightPx / ALL_PROJECTS_PAGE.height) * 100}%`,
          }}
        />
        {/* Clickable Seng's OG Practice Website card */}
        <a
          href={SENG_PROJECT_PATH}
          aria-label="Open Seng's OG Practice Website project"
          onClick={(e) => {
            e.preventDefault();
            onOpenSeng();
          }}
          className="portfolio-card-link absolute cursor-pointer"
          style={{
            left: `${(SENG_CARD_HOTSPOTS.allProjects.leftPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(SENG_CARD_HOTSPOTS.allProjects.topPx / ALL_PROJECTS_PAGE.height) * 100}%`,
            width: `${(SENG_CARD_HOTSPOTS.allProjects.widthPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(SENG_CARD_HOTSPOTS.allProjects.heightPx / ALL_PROJECTS_PAGE.height) * 100}%`,
          }}
        />
      </section>
    </main>
  );
}

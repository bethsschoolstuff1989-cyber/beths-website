import {
  CONTACT_LINKS,
  HOME_SECTIONS,
  NAV_ITEMS,
  NDP_CARD_HOTSPOTS,
  NDP_PROJECT_PATH,
  NavTarget,
  PEAK_CARD_HOTSPOTS,
  PEAK_PROJECT_PATH,
  PORTFOLIO_CANVAS_WIDTH,
  SA_TOURS_CARD_HOTSPOTS,
  SA_TOURS_PROJECT_PATH,
  SENG_CARD_HOTSPOTS,
  SENG_PROJECT_PATH,
} from '../utils/navigation';

interface HomePageProps {
  onNavigate: (target: NavTarget) => void;
  onOpenPeak: () => void;
  onOpenNdp: () => void;
  onOpenSaTours: () => void;
  onOpenSeng: () => void;
}

export function HomePage({
  onNavigate,
  onOpenPeak,
  onOpenNdp,
  onOpenSaTours,
  onOpenSeng,
}: HomePageProps) {
  return (
    <main className="portfolio-canvas relative w-full overflow-x-hidden bg-[#252525]">
      {/* Section 1: Landing Hero */}
      <section id="home" className="relative w-full">
        <img
          src={HOME_SECTIONS.landing.src}
          alt={HOME_SECTIONS.landing.alt}
          width={HOME_SECTIONS.landing.width}
          height={HOME_SECTIONS.landing.height}
          referrerPolicy="no-referrer"
          draggable={false}
          className="block w-full h-auto select-none"
        />
        {/* Mask only the baked-in static navbar glyphs so the silver chain stays intact and sticky nav never doubles */}
        {NAV_ITEMS.map((item) => (
          <div
            key={item.id}
            aria-hidden="true"
            className="pointer-events-none absolute bg-[#252525]"
            style={{
              left: `${((item.leftPx - 2) / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
              top: `${(44 / HOME_SECTIONS.landing.height) * 100}%`,
              width: `${((item.maskWidthPx + 4) / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
              height: `${(22 / HOME_SECTIONS.landing.height) * 100}%`,
            }}
          />
        ))}
      </section>

      {/* Section 2: Featured Works */}
      <section id="featured" className="relative w-full">
        <img
          src={HOME_SECTIONS.featured.src}
          alt={HOME_SECTIONS.featured.alt}
          width={HOME_SECTIONS.featured.width}
          height={HOME_SECTIONS.featured.height}
          referrerPolicy="no-referrer"
          draggable={false}
          className="block w-full h-auto select-none"
        />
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
            left: `${(PEAK_CARD_HOTSPOTS.featured.leftPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(PEAK_CARD_HOTSPOTS.featured.topPx / HOME_SECTIONS.featured.height) * 100}%`,
            width: `${(PEAK_CARD_HOTSPOTS.featured.widthPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(PEAK_CARD_HOTSPOTS.featured.heightPx / HOME_SECTIONS.featured.height) * 100}%`,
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
            left: `${(NDP_CARD_HOTSPOTS.featured.leftPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(NDP_CARD_HOTSPOTS.featured.topPx / HOME_SECTIONS.featured.height) * 100}%`,
            width: `${(NDP_CARD_HOTSPOTS.featured.widthPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(NDP_CARD_HOTSPOTS.featured.heightPx / HOME_SECTIONS.featured.height) * 100}%`,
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
            left: `${(SENG_CARD_HOTSPOTS.featured.leftPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(SENG_CARD_HOTSPOTS.featured.topPx / HOME_SECTIONS.featured.height) * 100}%`,
            width: `${(SENG_CARD_HOTSPOTS.featured.widthPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(SENG_CARD_HOTSPOTS.featured.heightPx / HOME_SECTIONS.featured.height) * 100}%`,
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
            left: `${(SA_TOURS_CARD_HOTSPOTS.featured.leftPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(SA_TOURS_CARD_HOTSPOTS.featured.topPx / HOME_SECTIONS.featured.height) * 100}%`,
            width: `${(SA_TOURS_CARD_HOTSPOTS.featured.widthPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(SA_TOURS_CARD_HOTSPOTS.featured.heightPx / HOME_SECTIONS.featured.height) * 100}%`,
          }}
        />
        {/* Mask baked-in ALL PROJECTS text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bg-[#252525]"
          style={{
            left: `${(1650 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(1050 / HOME_SECTIONS.featured.height) * 100}%`,
            width: `${(176 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(28 / HOME_SECTIONS.featured.height) * 100}%`,
          }}
        />
        {/* Interactive ALL PROJECTS link */}
        <div
          className="absolute leading-none"
          style={{
            left: `${(1656 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(1053 / HOME_SECTIONS.featured.height) * 100}%`,
          }}
        >
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('projects');
            }}
            className="portfolio-link whitespace-nowrap font-bold uppercase tracking-[-0.025em] leading-none"
            style={{
              fontSize: '1.15cqw',
            }}
          >
            ALL PROJECTS
          </a>
        </div>
      </section>

      {/* Section 3: About Me */}
      <section
        id="about"
        className="relative w-full scroll-mt-14 md:scroll-mt-[3.5vw]"
      >
        <img
          src={HOME_SECTIONS.about.src}
          alt={HOME_SECTIONS.about.alt}
          width={HOME_SECTIONS.about.width}
          height={HOME_SECTIONS.about.height}
          referrerPolicy="no-referrer"
          draggable={false}
          className="block w-full h-auto select-none"
        />
      </section>

      {/* Section 4: Contact */}
      <section
        id="contact"
        className="relative w-full scroll-mt-14 md:scroll-mt-[3.5vw]"
      >
        <img
          src={HOME_SECTIONS.contact.src}
          alt={HOME_SECTIONS.contact.alt}
          width={HOME_SECTIONS.contact.width}
          height={HOME_SECTIONS.contact.height}
          referrerPolicy="no-referrer"
          draggable={false}
          className="block w-full h-auto select-none"
        />

        {/* Interactive Contact Links replacing baked-in text while keeping icons intact */}
        {CONTACT_LINKS.map((link) => (
          <div key={link.id}>
            {/* Mask baked-in static text only (leaving left icon untouched) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bg-[#252525]"
              style={{
                left: `${((link.textLeftPx - 4) / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
                top: `${((link.rowTopPx + 4) / HOME_SECTIONS.contact.height) * 100}%`,
                width: `${(link.textWidthPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
                height: `${((link.rowHeightPx - 4) / HOME_SECTIONS.contact.height) * 100}%`,
              }}
            />
            <a
              href={link.href}
              aria-label={link.ariaLabel}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="portfolio-contact-row"
              style={{
                left: `${(link.iconLeftPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
                top: `${(link.rowTopPx / HOME_SECTIONS.contact.height) * 100}%`,
                width: `${((link.textLeftPx + link.textWidthPx - link.iconLeftPx) / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
                height: `${(link.rowHeightPx / HOME_SECTIONS.contact.height) * 100}%`,
              }}
            >
              <span
                className="portfolio-link whitespace-nowrap font-semibold tracking-[-0.02em] leading-none"
                style={{
                  marginLeft: `${((link.textLeftPx - link.iconLeftPx) / (link.textLeftPx + link.textWidthPx - link.iconLeftPx)) * 100}%`,
                  fontSize: '1.05cqw',
                }}
              >
                {link.label}
              </span>
            </a>
          </div>
        ))}
      </section>
    </main>
  );
}

import { NAV_ITEMS, NavTarget, PortfolioPage } from '../utils/navigation';

interface NavbarProps {
  currentPage: PortfolioPage;
  isScrolled: boolean;
  onNavigate: (target: NavTarget) => void;
}

export function Navbar({ currentPage, isScrolled, onNavigate }: NavbarProps) {
  return (
    <header
      data-scrolled={isScrolled ? 'true' : 'false'}
      data-page={currentPage}
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,backdrop-filter,border-color,box-shadow,padding] duration-200 ease-out ${
        isScrolled
          ? 'bg-[#252525]/60 backdrop-blur-md border-b border-white/12 shadow-[0_8px_32px_rgba(0,0,0,0.28)] py-3 md:py-[0.95vw]'
          : 'bg-transparent border-b border-transparent pt-3.5 pb-2 md:pt-[2.29vw] md:pb-[0.9vw]'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="w-full px-5 md:pl-[5.15625vw] md:pr-8 flex items-center gap-5 md:gap-[1.77vw]"
      >
        {NAV_ITEMS.map((item) => {
          const isCurrent =
            (currentPage === 'home' && item.id === 'home') ||
            (currentPage === 'projects' && item.id === 'projects');

          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isCurrent ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className="portfolio-link whitespace-nowrap shrink-0 font-bold uppercase tracking-[-0.025em] leading-none text-[13px] md:text-[clamp(13px,1.15vw,24px)] py-2 md:py-0"
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}

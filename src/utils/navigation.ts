export type PortfolioPage = 'home' | 'projects';
export type HomeSection = 'home' | 'featured' | 'about' | 'contact';
export type NavTarget = 'home' | 'projects' | 'about' | 'contact';

export interface LocationState {
  page: PortfolioPage;
  section: HomeSection | null;
}

export interface NavActionResult {
  nextPage: PortfolioPage;
  targetSection: HomeSection | null;
  shouldScrollTop: boolean;
  nextUrl: string;
}

export interface ContactLinkItem {
  id: 'email' | 'linkedin' | 'behance' | 'linktree';
  label: string;
  ariaLabel: string;
  href: string;
  external: boolean;
  /** Exact coordinates from the 1920x926 Contact canvas */
  rowTopPx: number;
  rowHeightPx: number;
  iconLeftPx: number;
  textLeftPx: number;
  textTopOffsetPx: number;
  textWidthPx: number;
}

export const PORTFOLIO_CANVAS_WIDTH = 1920;

export const HOME_SECTIONS = {
  landing: {
    id: 'home' as const,
    src: '/assets/aistudio/home_landing_page_7507841a.png',
    width: 1920,
    height: 1080,
    alt: "Beth's portfolio landing collage with Snoopy, pink film camera, glasses, plushies, and VIP passes",
  },
  featured: {
    id: 'featured' as const,
    src: '/assets/aistudio/home_featured_works_d14354f4.png',
    width: 1920,
    height: 1309,
    alt: 'Featured works showcase: Peak editorial guide, National Day Parade 2026, Seng OG Practice website, and SA Tours social media',
  },
  about: {
    id: 'about' as const,
    src: '/assets/aistudio/home_about_me_9a916cae.png',
    width: 1920,
    height: 1661,
    alt: 'About me spiral notebook spread with bio, industry projects, experience, education, and portfolio ID card',
  },
  contact: {
    id: 'contact' as const,
    src: '/assets/aistudio/home_contact_3a6e62e4.png',
    width: 1920,
    height: 926,
    alt: "Contact section let's connect with Elizabeth Tong portrait poster, plush keychain, and contact links",
  },
} as const;

export const ALL_PROJECTS_PAGE = {
  src: '/assets/aistudio/all_projects_3cc7915a.png',
  width: 1920,
  height: 2248,
  alt: 'All projects gallery spanning Editorial & Packaging, Photography, Motion & Multimedia, Motion & Campaign, Social Media Marketing, Digital / UI & UX, and Personal Works',
} as const;

export const NAV_ITEMS: ReadonlyArray<{
  id: NavTarget;
  label: string;
  href: string;
  /** Exact left coordinate of each nav label in the 1920px master canvas */
  leftPx: number;
  maskWidthPx: number;
}> = [
  { id: 'home', label: 'HOME', href: '/', leftPx: 99, maskWidthPx: 68 },
  { id: 'projects', label: 'PROJECTS', href: '/projects', leftPx: 197, maskWidthPx: 115 },
  { id: 'about', label: 'ABOUT', href: '/#about', leftPx: 344, maskWidthPx: 80 },
  { id: 'contact', label: 'CONTACT', href: '/#contact', leftPx: 453, maskWidthPx: 108 },
];

export const CONTACT_LINKS: ReadonlyArray<ContactLinkItem> = [
  {
    id: 'email',
    label: 'elittlebird.tong@gmail.com',
    ariaLabel: 'Email elittlebird.tong@gmail.com',
    href: 'mailto:elittlebird.tong@gmail.com',
    external: false,
    rowTopPx: 660,
    rowHeightPx: 35,
    iconLeftPx: 1332,
    textLeftPx: 1391,
    textTopOffsetPx: 7,
    textWidthPx: 250,
  },
  {
    id: 'linkedin',
    label: 'elizabeth tong',
    ariaLabel: 'LinkedIn profile for Elizabeth Tong',
    href: 'https://www.linkedin.com/in/elittlebird/',
    external: true,
    rowTopPx: 703,
    rowHeightPx: 36,
    iconLeftPx: 1332,
    textLeftPx: 1391,
    textTopOffsetPx: 8,
    textWidthPx: 150,
  },
  {
    id: 'behance',
    label: 'www.behance.net/elittlebird',
    ariaLabel: 'Behance portfolio for elittlebird',
    href: 'https://www.behance.net/elittlebird',
    external: true,
    rowTopPx: 749,
    rowHeightPx: 37,
    iconLeftPx: 1332,
    textLeftPx: 1390,
    textTopOffsetPx: 10,
    textWidthPx: 262,
  },
  {
    id: 'linktree',
    label: 'linktr.ee/elittlebird',
    ariaLabel: 'Linktree for elittlebird',
    href: 'https://linktr.ee/elittlebird',
    external: true,
    rowTopPx: 798,
    rowHeightPx: 43,
    iconLeftPx: 1332,
    textLeftPx: 1391,
    textTopOffsetPx: 9,
    textWidthPx: 175,
  },
];

export const SCROLL_GLASS_THRESHOLD_PX = 8;

export function isNavbarScrolled(scrollY: number): boolean {
  return scrollY > SCROLL_GLASS_THRESHOLD_PX;
}

export function parseLocationState(pathname: string, hash: string): LocationState {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const normalizedHash = hash.replace(/^#/, '').toLowerCase();

  if (normalizedPath === '/projects' || normalizedHash === 'projects') {
    return { page: 'projects', section: null };
  }

  if (normalizedHash === 'about') {
    return { page: 'home', section: 'about' };
  }
  if (normalizedHash === 'contact') {
    return { page: 'home', section: 'contact' };
  }
  if (normalizedHash === 'featured') {
    return { page: 'home', section: 'featured' };
  }
  if (normalizedHash === 'home') {
    return { page: 'home', section: 'home' };
  }

  return { page: 'home', section: null };
}

export function resolveNavAction(currentPage: PortfolioPage, target: NavTarget): NavActionResult {
  if (target === 'projects') {
    return {
      nextPage: 'projects',
      targetSection: null,
      shouldScrollTop: true,
      nextUrl: '/projects',
    };
  }

  if (target === 'home') {
    return {
      nextPage: 'home',
      targetSection: currentPage === 'home' ? 'home' : null,
      shouldScrollTop: true,
      nextUrl: '/',
    };
  }

  // 'about' or 'contact'
  return {
    nextPage: 'home',
    targetSection: target,
    shouldScrollTop: false,
    nextUrl: `/#${target}`,
  };
}

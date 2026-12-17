export type PortfolioPage =
  | 'home'
  | 'projects'
  | 'peak'
  | 'tiger-balm'
  | 'ndp'
  | 'sa-tours'
  | 'seng'
  | 'cpf';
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
export const PEAK_PROJECT_PATH = '/projects/peak-editorial-guide';
export const TIGER_BALM_PROJECT_PATH = '/projects/tiger-balm-haw-par-villa';
export const NDP_PROJECT_PATH = '/projects/national-day-parade-2026';
export const SA_TOURS_PROJECT_PATH = '/projects/sa-tours-social-media';
export const SENG_PROJECT_PATH = '/projects/sengs-og-practice-website';
export const CPF_PROJECT_PATH = '/projects/cpf-scam-awareness';

export const SENG_VIMEO_EMBED_URL =
  'https://player.vimeo.com/video/1254926194?autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1&playsinline=1';

export const CPF_ABOUT_VIMEO_EMBED_URL =
  'https://player.vimeo.com/video/1254954952?autopause=0&player_id=cpf-about&app_id=58479&autoplay=0&loop=1&playsinline=1';

export const CPF_CAMPAIGN_VIMEO_EMBED_URL =
  'https://player.vimeo.com/video/1254932244?autopause=0&player_id=cpf-campaign&app_id=58479&autoplay=0&loop=1&playsinline=1';

export const TIGER_BALM_FLIPBOOK_EMBED_URL =
  'https://heyzine.com/flip-book/3692bb2116.html';

export const NDP_MOCKUP_VIMEO_EMBED_URL =
  'https://player.vimeo.com/video/1254922693?autopause=0&player_id=ndp-mockup&app_id=58479&autoplay=0&muted=1&loop=1&playsinline=1';

export const NDP_CUBOID_VIMEO_EMBED_URL =
  'https://player.vimeo.com/video/1254913083?autopause=0&player_id=ndp-cuboid&app_id=58479&autoplay=1&muted=1&loop=1&playsinline=1';

export const NDP_FASCIA_VIMEO_EMBED_URL =
  'https://player.vimeo.com/video/1254913323?autopause=0&player_id=ndp-fascia&app_id=58479&autoplay=1&muted=1&loop=1&playsinline=1';

export const NDP_CHAPTER2_VIMEO_EMBED_URL =
  'https://player.vimeo.com/video/1254902874?autopause=0&player_id=ndp-chapter2&app_id=58479&autoplay=0&loop=1&playsinline=1';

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

export const PEAK_PROJECT_SECTIONS = [
  {
    id: 'peak-landing',
    src: '/assets/aistudio/peak_landing_page_31cf4802.png',
    width: 1920,
    height: 1080,
    alt: 'The Ultimate PEAK Survival Guide editorial and packaging design showcase',
  },
  {
    id: 'peak-about',
    src: '/assets/aistudio/peak_about_5f5cf92a.png',
    width: 1920,
    height: 966,
    alt: 'About this project: PEAK survival guide photographed outdoors with packaging envelope',
  },
  {
    id: 'peak-mockups',
    src: '/assets/aistudio/peak_mockups_9e885154.png',
    width: 1920,
    height: 2998,
    alt: 'PEAK survival guide booklet spreads, characters, gameplay, and Bingbong Airlines boarding pass',
  },
  {
    id: 'peak-process',
    src: '/assets/aistudio/peak_process_83a7c670.png',
    width: 1920,
    height: 720,
    alt: 'Hand-rendered biome drawings for the PEAK editorial guide',
  },
  {
    id: 'peak-footer',
    src: '/assets/aistudio/peak_footer_fdcf938b.png',
    width: 1920,
    height: 2301,
    alt: 'Manila envelope die-cut design, glossy cover finish details, and acknowledgements',
  },
] as const;

export const TIGER_BALM_PROJECT_SECTIONS = [
  {
    id: 'tiger-balm-landing',
    type: 'image' as const,
    src: '/assets/aistudio/sphoto_landing_page_eeb00f94.png',
    width: 1920,
    height: 1080,
    alt: 'Tiger Balm x Haw Par Villa photography and editorial publication showcase',
  },
  {
    id: 'tiger-balm-flipbook',
    type: 'iframe' as const,
    src: TIGER_BALM_FLIPBOOK_EMBED_URL,
    title: 'Tiger Balm x Haw Par Villa Editorial flipbook',
  },
  {
    id: 'tiger-balm-about',
    type: 'image' as const,
    src: '/assets/aistudio/sphoto_about_607e89f7.png',
    width: 1920,
    height: 966,
    alt: 'About this project: Tiger Balm and Haw Par Villa historical duality and editorial narrative',
  },
  {
    id: 'tiger-balm-pics',
    type: 'image' as const,
    src: '/assets/aistudio/sphoto_pics_c8bfbf1b.png',
    width: 1920,
    height: 909,
    alt: 'The shoot: Haw Par Villa photography contrasting serene sculptures and courts of hell exhibits',
  },
  {
    id: 'tiger-balm-mockups',
    type: 'image' as const,
    src: '/assets/aistudio/sphoto_mockups_b706c306.png',
    width: 1920,
    height: 1697,
    alt: 'Editorial spreads from The Gardens of Good and Evil highlighting The Promise of Peace',
  },
  {
    id: 'tiger-balm-footer',
    type: 'image' as const,
    src: '/assets/aistudio/sphoto_footer_02e2d768.png',
    width: 1920,
    height: 1031,
    alt: 'Haw Par Villa archway polaroid, The Price of Sin spread, and acknowledgements',
  },
] as const;

export const NDP_PROJECT_SECTIONS = [
  {
    id: 'ndp-landing',
    type: 'image' as const,
    src: '/assets/aistudio/ndp_landing_page_ab2da112.png',
    width: 1920,
    height: 1080,
    alt: 'National Day Parade 2026 Chapter 2 motion and multimedia showcase',
  },
  {
    id: 'ndp-about',
    type: 'image' as const,
    src: '/assets/aistudio/ndp_about_d4784ab9.png',
    width: 1920,
    height: 966,
    alt: "About this project: Singapore's National Day Parade 2026 Chapter 2 Go Beyond the Ordinary",
  },
  {
    id: 'ndp-moodboard',
    type: 'image' as const,
    src: '/assets/aistudio/ndp_moodboard_02adbbf1.png',
    width: 1920,
    height: 764,
    alt: 'Rasa Sayang moodboard exploring tactile grain textures, forest greens, and modern cultural motifs',
  },
  {
    id: 'ndp-concept',
    type: 'image' as const,
    src: '/assets/aistudio/ndp_concept_43ffdba5.png',
    width: 1920,
    height: 931,
    alt: 'Rasa Sayang motion concept illustrations and LED screen storyboard frames',
  },
  {
    id: 'ndp-mockup-video',
    type: 'vimeo' as const,
    src: NDP_MOCKUP_VIMEO_EMBED_URL,
    title: 'ndp mockup',
    paddingClass: 'pt-[40.52%]',
    mode: 'scroll-muted' as const,
  },
  {
    id: 'ndp-cuboid-video',
    type: 'vimeo' as const,
    src: NDP_CUBOID_VIMEO_EMBED_URL,
    title: 'rasa sayang cuboid motion test',
    paddingClass: 'pt-[15.56%]',
    mode: 'autoplay-muted' as const,
  },
  {
    id: 'ndp-fascia-video',
    type: 'vimeo' as const,
    src: NDP_FASCIA_VIMEO_EMBED_URL,
    title: 'rasa sayang fascia motion test',
    paddingClass: 'pt-[6.58%]',
    mode: 'autoplay-muted' as const,
  },
  {
    id: 'ndp-final-iterations',
    type: 'image' as const,
    src: '/assets/aistudio/ndp_final_iterations_a23c62bc.png',
    width: 1920,
    height: 907,
    alt: 'Final visual direction for Rasa Sayang cuboid and fascia LED canvas',
  },
  {
    id: 'ndp-phototaking',
    type: 'image' as const,
    src: '/assets/aistudio/ndp_phototaking_aa994d8f.png',
    width: 1920,
    height: 1058,
    alt: "The People's Parade featured everyday Singaporean profile photoshoot",
  },
  {
    id: 'ndp-photos',
    type: 'image' as const,
    src: '/assets/aistudio/ndp_photos_3a6010f3.png',
    width: 1920,
    height: 1118,
    alt: 'Live stadium performance photos of National Day Parade 2026 Rasa Sayang visuals',
  },
  {
    id: 'ndp-chapter2-video',
    type: 'vimeo' as const,
    src: NDP_CHAPTER2_VIMEO_EMBED_URL,
    title: 'NDP 2026 CHAPTER 2',
    paddingClass: 'pt-[56.25%]',
    mode: 'scroll-audio' as const,
  },
  {
    id: 'ndp-footer',
    type: 'image' as const,
    src: '/assets/aistudio/ndp_footer_5faf88fb.png',
    width: 1920,
    height: 1194,
    alt: 'National Day Parade 2026 acknowledgements, behind-the-scenes portrait, and Pledge 60 photo',
  },
] as const;

export const SA_TOURS_PROJECT_SECTIONS = [
  {
    id: 'sa-landing',
    type: 'image' as const,
    src: '/assets/aistudio/sa_tours_landing_page_0c0f6b27.png',
    width: 1920,
    height: 1080,
    alt: "SA Tours Social Media Marketing showcase with MeiMei's Travel Journal Instagram feed",
  },
  {
    id: 'sa-about',
    type: 'image' as const,
    src: '/assets/aistudio/sa_about_910c507d.png',
    width: 1920,
    height: 1865,
    alt: 'SA Tours omnichannel integration app screens and project overview',
  },
  {
    id: 'sa-blindboxes',
    type: 'image' as const,
    src: '/assets/aistudio/sm_blindboxes_393e66e2.png',
    width: 1920,
    height: 1756,
    alt: "MeiMei's Travel Journal user engagement blind boxes and plush keychain designs",
  },
  {
    id: 'sa-stories',
    type: 'video' as const,
    src: '/assets/aistudio/sa_tours_stories_b44c68e0.mp4',
    width: 1920,
    height: 720,
    alt: 'SA Tours Instagram Stories animations featuring travel fair countdowns and MeiMei blind box previews',
  },
  {
    id: 'sa-footer',
    type: 'image' as const,
    src: '/assets/aistudio/sa_footer_48140097.png',
    width: 1920,
    height: 1181,
    alt: "MeiMei's Travel Journal photo frame showcase and acknowledgements",
  },
] as const;

export const SENG_PROJECT_SECTIONS = [
  {
    id: 'seng-landing',
    type: 'image' as const,
    src: '/assets/aistudio/intern_landing_page_2444c9c5.png',
    width: 1920,
    height: 1080,
    alt: "Seng's OG Practice website UI/UX design showcase on laptop and mobile",
  },
  {
    id: 'seng-about',
    type: 'image' as const,
    src: '/assets/aistudio/seng_about_cfcc9aae.png',
    width: 1920,
    height: 966,
    alt: "About Seng's OG Practice web design internship project at Elves Lab",
  },
  {
    id: 'seng-layout',
    type: 'image' as const,
    src: '/assets/aistudio/seng_layout_0d5c2174.png',
    width: 1920,
    height: 1302,
    alt: "Modular mobile and desktop layouts for Seng's OG Practice treatment pages",
  },
  {
    id: 'seng-walkthrough',
    type: 'vimeo' as const,
    src: SENG_VIMEO_EMBED_URL,
    title: 'seng clinic walkthrough',
  },
  {
    id: 'seng-footer',
    type: 'image' as const,
    src: '/assets/aistudio/seng_footer_489f9f68.png',
    width: 1920,
    height: 2515,
    alt: "Design aesthetics, responsive subpages, and acknowledgements for Seng's OG Practice",
  },
] as const;

export const CPF_PROJECT_SECTIONS = [
  {
    id: 'cpf-landing',
    type: 'image' as const,
    src: '/assets/aistudio/cpf_landing_page_56cdf130.png',
    width: 1920,
    height: 1080,
    alt: 'CPF Beat the Scam with Ollie motion and campaign design showcase',
  },
  {
    id: 'cpf-about-video',
    type: 'vimeo' as const,
    src: CPF_ABOUT_VIMEO_EMBED_URL,
    title: 'cpf about',
    paddingClass: 'pt-[50.31%]',
    preferAudio: true,
  },
  {
    id: 'cpf-character-sheet',
    type: 'image' as const,
    src: '/assets/aistudio/cpf_character_sheet_2cf3ec6e.png',
    width: 1920,
    height: 1211,
    alt: "Ollie Otter character sheet and turnaround design for CPF scam awareness",
  },
  {
    id: 'cpf-campaign-video',
    type: 'vimeo' as const,
    src: CPF_CAMPAIGN_VIMEO_EMBED_URL,
    title: 'CPF Beat The Scam With Ollie Campaign Video',
    paddingClass: 'pt-[56.25%]',
    preferAudio: true,
  },
  {
    id: 'cpf-mockups',
    type: 'image' as const,
    src: '/assets/aistudio/mockups_35ca0104.png',
    width: 1920,
    height: 1346,
    alt: 'Beat the Scam with Ollie heartland roadshow mockups at Tampines Hub and Heartbeat@Bedok',
  },
  {
    id: 'cpf-footer',
    type: 'image' as const,
    src: '/assets/aistudio/cpf_footer_9e5bb5ee.png',
    width: 1920,
    height: 1067,
    alt: 'CPF scam awareness acknowledgements and Ollie Otter stop, check, verify illustration',
  },
] as const;

export const PEAK_CARD_HOTSPOTS = {
  featured: {
    leftPx: 614,
    topPx: 73,
    widthPx: 548,
    heightPx: 422,
  },
  allProjects: {
    leftPx: 101,
    topPx: 440,
    widthPx: 548,
    heightPx: 422,
  },
} as const;

export const SA_TOURS_CARD_HOTSPOTS = {
  featured: {
    leftPx: 1274,
    topPx: 562,
    widthPx: 548,
    heightPx: 422,
  },
  allProjects: {
    leftPx: 681,
    topPx: 1055,
    widthPx: 548,
    heightPx: 422,
  },
} as const;

export const SENG_CARD_HOTSPOTS = {
  featured: {
    leftPx: 614,
    topPx: 562,
    widthPx: 548,
    heightPx: 422,
  },
  allProjects: {
    leftPx: 1259,
    topPx: 1055,
    widthPx: 548,
    heightPx: 422,
  },
} as const;

export const TIGER_BALM_CARD_HOTSPOTS = {
  allProjects: {
    leftPx: 681,
    topPx: 440,
    widthPx: 548,
    heightPx: 422,
  },
} as const;

export const NDP_CARD_HOTSPOTS = {
  featured: {
    leftPx: 1274,
    topPx: 73,
    widthPx: 548,
    heightPx: 422,
  },
  allProjects: {
    leftPx: 1259,
    topPx: 440,
    widthPx: 548,
    heightPx: 422,
  },
} as const;

export const CPF_CARD_HOTSPOTS = {
  allProjects: {
    leftPx: 101,
    topPx: 1055,
    widthPx: 548,
    heightPx: 422,
  },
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

  if (normalizedPath === PEAK_PROJECT_PATH) {
    return { page: 'peak', section: null };
  }

  if (normalizedPath === TIGER_BALM_PROJECT_PATH) {
    return { page: 'tiger-balm', section: null };
  }

  if (normalizedPath === NDP_PROJECT_PATH) {
    return { page: 'ndp', section: null };
  }

  if (normalizedPath === SA_TOURS_PROJECT_PATH) {
    return { page: 'sa-tours', section: null };
  }

  if (normalizedPath === SENG_PROJECT_PATH) {
    return { page: 'seng', section: null };
  }

  if (normalizedPath === CPF_PROJECT_PATH) {
    return { page: 'cpf', section: null };
  }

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

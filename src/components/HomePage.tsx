import { useEffect, useLayoutEffect, useRef } from 'react';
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
import {
  ElementMotion,
  LANDING_MOTION_SPECS,
  computeLandingScrollProgress,
  computeSectionEnterProgress,
  computeSectionTraverseProgress,
  getAboutMotionState,
  getContactMotionState,
  getFeaturedMotionState,
  getLandingElementMotion,
} from '../utils/scrollAnimations';

interface HomePageProps {
  onNavigate: (target: NavTarget) => void;
  onOpenPeak: () => void;
  onOpenNdp: () => void;
  onOpenSaTours: () => void;
  onOpenSeng: () => void;
}

type LandingSliceKey = keyof typeof LANDING_MOTION_SPECS;

interface LandingSliceConfig {
  key: LandingSliceKey;
  src: string;
  alt: string;
  leftPx: number;
  topPx: number;
  widthPx: number;
  heightPx: number;
  zIndex: number;
}

const LANDING_SLICES: ReadonlyArray<LandingSliceConfig> = [
  {
    key: 'chain',
    src: '/assets/home_slices/landing_top_chain.png',
    alt: 'Silver star chain',
    leftPx: 190,
    topPx: 0,
    widthPx: 150,
    heightPx: 345,
    zIndex: 12,
  },
  {
    key: 'starsLeft',
    src: '/assets/home_slices/landing_top_stars_left.png',
    alt: 'Pastel glitter star hairclips',
    leftPx: 320,
    topPx: 190,
    widthPx: 220,
    heightPx: 245,
    zIndex: 13,
  },
  {
    key: 'starRed',
    src: '/assets/home_slices/landing_top_star_red.png',
    alt: 'Red glitter star clip',
    leftPx: 845,
    topPx: 325,
    widthPx: 85,
    heightPx: 80,
    zIndex: 14,
  },
  {
    key: 'pinkSnoopy',
    src: '/assets/home_slices/landing_top_pink_snoopy.png',
    alt: 'Pink Snoopy plush keychain',
    leftPx: 952,
    topPx: 222,
    widthPx: 163,
    heightPx: 225,
    zIndex: 15,
  },
  {
    key: 'lanyards',
    src: '/assets/home_slices/landing_top_lanyards.png',
    alt: 'ITZY VIP concert lanyards and passes',
    leftPx: 1325,
    topPx: 0,
    widthPx: 545,
    heightPx: 525,
    zIndex: 14,
  },
  {
    key: 'camera',
    src: '/assets/home_slices/landing_left_camera.png',
    alt: 'Pink Kodak M35 film camera',
    leftPx: 0,
    topPx: 405,
    widthPx: 615,
    heightPx: 385,
    zIndex: 15,
  },
  {
    key: 'snoopy',
    src: '/assets/home_slices/landing_left_snoopy.png',
    alt: 'White Snoopy plush toy',
    leftPx: 470,
    topPx: 230,
    widthPx: 330,
    heightPx: 385,
    zIndex: 18,
  },
  {
    key: 'doll',
    src: '/assets/home_slices/landing_right_doll.png',
    alt: 'Pink bunny hoodie art toy doll',
    leftPx: 1118,
    topPx: 145,
    widthPx: 292,
    heightPx: 500,
    zIndex: 22,
  },
  {
    key: 'rosie',
    src: '/assets/home_slices/landing_right_rosie.png',
    alt: 'Rosie vinyl LP record',
    leftPx: 1265,
    topPx: 365,
    widthPx: 500,
    heightPx: 645,
    zIndex: 16,
  },
  {
    key: 'glasses',
    src: '/assets/home_slices/landing_bottom_glasses.png',
    alt: 'Black framed glasses and pink star clip',
    leftPx: 335,
    topPx: 660,
    widthPx: 400,
    heightPx: 245,
    zIndex: 17,
  },
  {
    key: 'cat',
    src: '/assets/home_slices/landing_bottom_cat.png',
    alt: 'Cream plush cat',
    leftPx: 745,
    topPx: 585,
    widthPx: 260,
    heightPx: 340,
    zIndex: 22,
  },
  {
    key: 'bunny',
    src: '/assets/home_slices/landing_bottom_bunny.png',
    alt: 'White bunny plush keychain',
    leftPx: 1025,
    topPx: 605,
    widthPx: 240,
    heightPx: 355,
    zIndex: 22,
  },
];

const ABOUT_TEXT_LAYERS = [
  {
    id: 'intro',
    src: '/assets/home_slices/about_text_intro.png',
    alt: 'Nice to meet you bio text',
    leftPx: 232,
    topPx: 272,
    widthPx: 725,
    heightPx: 465,
  },
  {
    id: 'projects',
    src: '/assets/home_slices/about_text_projects.png',
    alt: 'Industry projects section text',
    leftPx: 250,
    topPx: 740,
    widthPx: 690,
    heightPx: 335,
  },
  {
    id: 'experience',
    src: '/assets/home_slices/about_text_experience.png',
    alt: 'Experience section text',
    leftPx: 275,
    topPx: 1095,
    widthPx: 710,
    heightPx: 325,
  },
  {
    id: 'education',
    src: '/assets/home_slices/about_text_education.png',
    alt: 'Education section text',
    leftPx: 1175,
    topPx: 970,
    widthPx: 685,
    heightPx: 365,
  },
] as const;

function applyMotionStyle(el: HTMLElement | null, motion: ElementMotion) {
  if (!el) return;
  el.style.transform = `translate3d(${motion.xPercent.toFixed(3)}%, ${motion.yPercent.toFixed(3)}%, 0) rotate(${motion.rotateDeg.toFixed(3)}deg) scale(${motion.scale.toFixed(4)})`;
  el.style.opacity = motion.opacity.toFixed(4);
}

export function HomePage({
  onNavigate,
  onOpenPeak,
  onOpenNdp,
  onOpenSaTours,
  onOpenSeng,
}: HomePageProps) {
  const homeSectionRef = useRef<HTMLElement | null>(null);
  const featuredSectionRef = useRef<HTMLElement | null>(null);
  const aboutSectionRef = useRef<HTMLElement | null>(null);
  const contactSectionRef = useRef<HTMLElement | null>(null);

  const landingRefs = useRef<Partial<Record<LandingSliceKey, HTMLImageElement | null>>>({});

  const featuredTitleRef = useRef<HTMLImageElement | null>(null);
  const featuredCardRefs = useRef<Array<HTMLDivElement | null>>([null, null, null, null]);
  const featuredCharmsARef = useRef<HTMLImageElement | null>(null);
  const featuredCharmsBRef = useRef<HTMLImageElement | null>(null);
  const featuredAllProjectsRef = useRef<HTMLDivElement | null>(null);

  const aboutTitleRef = useRef<HTMLImageElement | null>(null);
  const aboutNotebookRef = useRef<HTMLDivElement | null>(null);
  const aboutReceiptRef = useRef<HTMLImageElement | null>(null);
  const aboutButtonsRef = useRef<HTMLImageElement | null>(null);
  const aboutTextRefs = useRef<Array<HTMLImageElement | null>>([null, null, null, null]);

  const contactLeftRef = useRef<HTMLImageElement | null>(null);
  const contactStage1Ref = useRef<HTMLImageElement | null>(null);
  const contactStage2Ref = useRef<HTMLImageElement | null>(null);
  const contactStage3Ref = useRef<HTMLDivElement | null>(null);

  const applyAllFrames = (
    introProgress: number,
    landingScroll: number,
    featuredEnter: number,
    featuredTraverse: number,
    aboutEnter: number,
    aboutTraverse: number,
    contactEnter: number,
    reducedMotion: boolean,
  ) => {
    for (const slice of LANDING_SLICES) {
      const m = getLandingElementMotion(slice.key, introProgress, landingScroll, reducedMotion);
      applyMotionStyle(landingRefs.current[slice.key] ?? null, m);
    }

    const featured = getFeaturedMotionState(featuredEnter, featuredTraverse, reducedMotion);
    applyMotionStyle(featuredTitleRef.current, featured.title);
    featured.cards.forEach((m, i) => applyMotionStyle(featuredCardRefs.current[i], m));
    applyMotionStyle(featuredCharmsARef.current, featured.charmsA);
    applyMotionStyle(featuredCharmsBRef.current, featured.charmsB);
    applyMotionStyle(featuredAllProjectsRef.current, featured.allProjects);

    const about = getAboutMotionState(aboutEnter, aboutTraverse, reducedMotion);
    applyMotionStyle(aboutTitleRef.current, about.title);
    applyMotionStyle(aboutNotebookRef.current, about.notebook);
    applyMotionStyle(aboutReceiptRef.current, about.receipt);
    applyMotionStyle(aboutButtonsRef.current, about.buttons);
    about.textStages.forEach((stage, i) => {
      const el = aboutTextRefs.current[i];
      if (!el) return;
      el.style.transform = `translate3d(0, ${stage.yPercent.toFixed(3)}%, 0)`;
      el.style.opacity = stage.opacity.toFixed(4);
      el.style.clipPath =
        stage.clipBottomPercent > 0.05
          ? `inset(0 0 ${stage.clipBottomPercent.toFixed(2)}% 0)`
          : 'inset(0 0 0 0)';
    });

    const contact = getContactMotionState(contactEnter, reducedMotion);
    applyMotionStyle(contactLeftRef.current, contact.elementsLeft);
    applyMotionStyle(contactStage1Ref.current, contact.stage1Title);
    applyMotionStyle(contactStage2Ref.current, contact.stage2SayHi);
    applyMotionStyle(contactStage3Ref.current, contact.stage3Info);
  };

  useLayoutEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vh = typeof window !== 'undefined' ? window.innerHeight || 900 : 900;
    const initialAtTop = typeof window !== 'undefined' ? window.scrollY <= 12 : true;

    const measureTargets = () => {
      const hr = homeSectionRef.current?.getBoundingClientRect();
      const fr = featuredSectionRef.current?.getBoundingClientRect();
      const ar = aboutSectionRef.current?.getBoundingClientRect();
      const cr = contactSectionRef.current?.getBoundingClientRect();

      return {
        landingScroll: hr ? computeLandingScrollProgress(hr.top, hr.height) : 0,
        featuredEnter: fr ? computeSectionEnterProgress(fr.top, fr.bottom, fr.height, vh) : 0,
        featuredTraverse: fr ? computeSectionTraverseProgress(fr.top, fr.height, vh) : 0.5,
        aboutEnter: ar ? computeSectionEnterProgress(ar.top, ar.bottom, ar.height, vh) : 0,
        aboutTraverse: ar ? computeSectionTraverseProgress(ar.top, ar.height, vh) : 0.5,
        contactEnter: cr ? computeSectionEnterProgress(cr.top, cr.bottom, cr.height, vh) : 0,
      };
    };

    const t = measureTargets();
    applyAllFrames(
      reduced || !initialAtTop ? 1 : 0,
      t.landingScroll,
      t.featuredEnter,
      t.featuredTraverse,
      t.aboutEnter,
      t.aboutTraverse,
      t.contactEnter,
      reduced,
    );
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    const getTargets = () => {
      const vh = window.innerHeight || 900;
      const hr = homeSectionRef.current?.getBoundingClientRect();
      const fr = featuredSectionRef.current?.getBoundingClientRect();
      const ar = aboutSectionRef.current?.getBoundingClientRect();
      const cr = contactSectionRef.current?.getBoundingClientRect();

      return {
        landingScroll: hr ? computeLandingScrollProgress(hr.top, hr.height) : 0,
        featuredEnter: fr ? computeSectionEnterProgress(fr.top, fr.bottom, fr.height, vh) : 0,
        featuredTraverse: fr ? computeSectionTraverseProgress(fr.top, fr.height, vh) : 0.5,
        aboutEnter: ar ? computeSectionEnterProgress(ar.top, ar.bottom, ar.height, vh) : 0,
        aboutTraverse: ar ? computeSectionTraverseProgress(ar.top, ar.height, vh) : 0.5,
        contactEnter: cr ? computeSectionEnterProgress(cr.top, cr.bottom, cr.height, vh) : 0,
      };
    };

    const initialTargets = getTargets();
    const state = {
      intro: reducedMotion || window.scrollY > 12 ? 1 : 0,
      ...initialTargets,
    };
    let target = { ...initialTargets };
    const startTime = performance.now();
    const INTRO_DURATION_MS = 780;

    let rafId = 0;
    let lastTs = startTime;
    let dirty = true;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      if (reducedMotion) {
        state.intro = 1;
        state.landingScroll = target.landingScroll;
        state.featuredEnter = target.featuredEnter;
        state.featuredTraverse = target.featuredTraverse;
        state.aboutEnter = target.aboutEnter;
        state.aboutTraverse = target.aboutTraverse;
        state.contactEnter = target.contactEnter;
        applyAllFrames(
          1,
          state.landingScroll,
          state.featuredEnter,
          state.featuredTraverse,
          state.aboutEnter,
          state.aboutTraverse,
          state.contactEnter,
          true,
        );
        rafId = 0;
        return;
      }

      if (state.intro < 1) {
        state.intro = Math.min(1, (now - startTime) / INTRO_DURATION_MS);
        dirty = true;
      }

      const damping = 1 - Math.exp(-13 * dt);
      const keys = [
        'landingScroll',
        'featuredEnter',
        'featuredTraverse',
        'aboutEnter',
        'aboutTraverse',
        'contactEnter',
      ] as const;

      let moving = state.intro < 1;
      for (const k of keys) {
        const diff = target[k] - state[k];
        if (Math.abs(diff) > 0.0004) {
          state[k] += diff * damping;
          moving = true;
          dirty = true;
        } else if (diff !== 0) {
          state[k] = target[k];
          dirty = true;
        }
      }

      if (dirty) {
        applyAllFrames(
          state.intro,
          state.landingScroll,
          state.featuredEnter,
          state.featuredTraverse,
          state.aboutEnter,
          state.aboutTraverse,
          state.contactEnter,
          false,
        );
        dirty = false;
      }

      if (moving) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      target = getTargets();
      dirty = true;
      if (!rafId) {
        lastTs = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      scheduleTick();
    };

    window.addEventListener('scroll', scheduleTick, { passive: true });
    window.addEventListener('resize', scheduleTick, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);

    // Run initial frame loop for load-in entrance
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', scheduleTick);
      window.removeEventListener('resize', scheduleTick);
      motionQuery.removeEventListener('change', handleMotionChange);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const featuredCards = [
    {
      id: 'peak',
      src: '/assets/home_slices/featured_card_peak.png',
      alt: 'Peak Editorial Guide Polaroid card',
      leftPx: 606,
      topPx: 66,
      href: PEAK_PROJECT_PATH,
      ariaLabel: 'Open Peak Editorial Guide project',
      hotspot: PEAK_CARD_HOTSPOTS.featured,
      onOpen: onOpenPeak,
    },
    {
      id: 'ndp',
      src: '/assets/home_slices/featured_card_ndp.png',
      alt: 'National Day Parade 2026 Polaroid card',
      leftPx: 1266,
      topPx: 66,
      href: NDP_PROJECT_PATH,
      ariaLabel: 'Open National Day Parade 2026 project',
      hotspot: NDP_CARD_HOTSPOTS.featured,
      onOpen: onOpenNdp,
    },
    {
      id: 'seng',
      src: '/assets/home_slices/featured_card_seng.png',
      alt: "Seng's OG Practice Website Polaroid card",
      leftPx: 606,
      topPx: 555,
      href: SENG_PROJECT_PATH,
      ariaLabel: "Open Seng's OG Practice Website project",
      hotspot: SENG_CARD_HOTSPOTS.featured,
      onOpen: onOpenSeng,
    },
    {
      id: 'sa-tours',
      src: '/assets/home_slices/featured_card_sa.png',
      alt: 'SA Tours Social Media Polaroid card',
      leftPx: 1266,
      topPx: 555,
      href: SA_TOURS_PROJECT_PATH,
      ariaLabel: 'Open SA Tours Social Media project',
      hotspot: SA_TOURS_CARD_HOTSPOTS.featured,
      onOpen: onOpenSaTours,
    },
  ];

  return (
    <main className="portfolio-canvas relative w-full overflow-x-hidden bg-[#252525]">
      {/* Section 1: Landing Hero — elements enter/exit from all 4 directions excluding static text & sticky navbar */}
      <section
        id="home"
        aria-label={HOME_SECTIONS.landing.alt}
        ref={homeSectionRef}
        className="relative w-full bg-[#252525]"
        style={{ aspectRatio: `${HOME_SECTIONS.landing.width} / ${HOME_SECTIONS.landing.height}` }}
      >
        {LANDING_SLICES.map((slice) => (
          <img
            key={slice.key}
            ref={(el) => {
              landingRefs.current[slice.key] = el;
            }}
            src={slice.src}
            alt={slice.alt}
            width={slice.widthPx}
            height={slice.heightPx}
            draggable={false}
            data-direction={LANDING_MOTION_SPECS[slice.key].direction}
            className="scroll-anim-layer pointer-events-none absolute select-none"
            style={{
              left: `${(slice.leftPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
              top: `${(slice.topPx / HOME_SECTIONS.landing.height) * 100}%`,
              width: `${(slice.widthPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
              height: `${(slice.heightPx / HOME_SECTIONS.landing.height) * 100}%`,
              zIndex: slice.zIndex,
            }}
          />
        ))}

        {/* Static Centered Hero Typography ("beth's portfolio") — excluded from scroll movement */}
        <img
          src="/assets/home_slices/landing_title.png"
          alt="beth's portfolio"
          width={445}
          height={270}
          draggable={false}
          data-static-hero="true"
          className="pointer-events-none absolute z-20 select-none"
          style={{
            left: `${(755 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(385 / HOME_SECTIONS.landing.height) * 100}%`,
            width: `${(445 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(270 / HOME_SECTIONS.landing.height) * 100}%`,
          }}
        />

        {/* Mask baked-in static navbar zone just in case */}
        {NAV_ITEMS.map((item) => (
          <div
            key={item.id}
            aria-hidden="true"
            className="pointer-events-none absolute bg-transparent"
            style={{
              left: `${((item.leftPx - 2) / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
              top: `${(44 / HOME_SECTIONS.landing.height) * 100}%`,
              width: `${((item.maskWidthPx + 4) / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
              height: `${(22 / HOME_SECTIONS.landing.height) * 100}%`,
            }}
          />
        ))}
      </section>

      {/* Section 2: Featured Works — Staggered Polaroid Drop + Floating Charm Parallax */}
      <section
        id="featured"
        aria-label={HOME_SECTIONS.featured.alt}
        ref={featuredSectionRef}
        className="relative z-20 w-full bg-[#252525]"
        style={{ aspectRatio: `${HOME_SECTIONS.featured.width} / ${HOME_SECTIONS.featured.height}` }}
      >
        {/* Bottom-seam lotus stems & photocard clasp stay anchored cleanly across Featured <-> About seam */}
        <img
          src="/assets/home_slices/featured_seam_base.png"
          alt=""
          aria-hidden="true"
          width={1920}
          height={169}
          draggable={false}
          className="pointer-events-none absolute z-30 select-none"
          style={{
            left: '0%',
            top: `${(1140 / HOME_SECTIONS.featured.height) * 100}%`,
            width: '100%',
            height: `${(169 / HOME_SECTIONS.featured.height) * 100}%`,
          }}
        />

        {/* Dual-layer floating decorative stars & pastel buttons */}
        <img
          ref={featuredCharmsARef}
          src="/assets/home_slices/featured_charms_a.png"
          alt="Glitter star and button charms"
          width={1100}
          height={790}
          draggable={false}
          className="scroll-anim-layer pointer-events-none absolute z-10 select-none"
          style={{
            left: '0%',
            top: `${(475 / HOME_SECTIONS.featured.height) * 100}%`,
            width: `${(1100 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(790 / HOME_SECTIONS.featured.height) * 100}%`,
          }}
        />
        <img
          ref={featuredCharmsBRef}
          src="/assets/home_slices/featured_charms_b.png"
          alt="Sparkle outline star and button accents"
          width={600}
          height={560}
          draggable={false}
          className="scroll-anim-layer pointer-events-none absolute z-10 select-none"
          style={{
            left: '0%',
            top: `${(560 / HOME_SECTIONS.featured.height) * 100}%`,
            width: `${(600 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(560 / HOME_SECTIONS.featured.height) * 100}%`,
          }}
        />

        {/* "featured works" section title */}
        <img
          ref={featuredTitleRef}
          src="/assets/home_slices/featured_title.png"
          alt="featured works"
          width={415}
          height={265}
          draggable={false}
          className="scroll-anim-layer pointer-events-none absolute z-20 select-none"
          style={{
            left: `${(85 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(60 / HOME_SECTIONS.featured.height) * 100}%`,
            width: `${(415 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(265 / HOME_SECTIONS.featured.height) * 100}%`,
          }}
        />

        {/* 4 Staggered Polaroid Project Cards */}
        {featuredCards.map((card, idx) => (
          <div
            key={card.id}
            ref={(el) => {
              featuredCardRefs.current[idx] = el;
            }}
            className="scroll-anim-layer absolute z-20"
            style={{
              left: `${(card.leftPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
              top: `${(card.topPx / HOME_SECTIONS.featured.height) * 100}%`,
              width: `${(564 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
              height: `${(438 / HOME_SECTIONS.featured.height) * 100}%`,
            }}
          >
            <img
              src={card.src}
              alt={card.alt}
              width={564}
              height={438}
              draggable={false}
              className="pointer-events-none block h-full w-full select-none"
            />
            <a
              href={card.href}
              aria-label={card.ariaLabel}
              onClick={(e) => {
                e.preventDefault();
                card.onOpen();
              }}
              className="portfolio-card-link absolute cursor-pointer"
              style={{
                left: `${((card.hotspot.leftPx - card.leftPx) / 564) * 100}%`,
                top: `${((card.hotspot.topPx - card.topPx) / 438) * 100}%`,
                width: `${(card.hotspot.widthPx / 564) * 100}%`,
                height: `${(card.hotspot.heightPx / 438) * 100}%`,
              }}
            />
          </div>
        ))}

        {/* Interactive ALL PROJECTS link */}
        <div
          ref={featuredAllProjectsRef}
          className="scroll-anim-layer absolute z-20 leading-none"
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

      {/* Section 3: About Me — Notebook Spread Unfold + Receipt Slide + Sequential Ink-Reveal Text */}
      <section
        id="about"
        aria-label={HOME_SECTIONS.about.alt}
        ref={aboutSectionRef}
        className="relative z-10 w-full scroll-mt-14 bg-[#252525] md:scroll-mt-[3.5vw]"
        style={{ aspectRatio: `${HOME_SECTIONS.about.width} / ${HOME_SECTIONS.about.height}` }}
      >
        {/* Top-seam lotus petals & photocard keychain anchored flush to Featured Works bottom seam */}
        <img
          src="/assets/home_slices/about_seam_lotus.png"
          alt="Lego lotus bouquet"
          width={640}
          height={385}
          draggable={false}
          className="pointer-events-none absolute left-0 top-0 z-30 select-none"
          style={{
            width: `${(640 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(385 / HOME_SECTIONS.about.height) * 100}%`,
          }}
        />
        <img
          src="/assets/home_slices/about_seam_photocard.png"
          alt="Decorated photocard keychain"
          width={375}
          height={350}
          draggable={false}
          className="pointer-events-none absolute top-0 z-30 select-none"
          style={{
            left: `${(1545 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            width: `${(375 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(350 / HOME_SECTIONS.about.height) * 100}%`,
          }}
        />

        {/* Spotify Receiptify tucked beneath left edge of notebook */}
        <img
          ref={aboutReceiptRef}
          src="/assets/home_slices/about_receipt.png"
          alt="Spotify Receiptify music receipt"
          width={275}
          height={1230}
          draggable={false}
          className="scroll-anim-layer pointer-events-none absolute left-0 z-10 select-none"
          style={{
            top: `${(215 / HOME_SECTIONS.about.height) * 100}%`,
            width: `${(275 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(1230 / HOME_SECTIONS.about.height) * 100}%`,
          }}
        />

        {/* Spiral Notebook Spread + Animated Typography locked in page coordinate space */}
        <div
          ref={aboutNotebookRef}
          className="scroll-anim-layer pointer-events-none absolute inset-0 z-20"
        >
          <img
            src="/assets/home_slices/about_notebook.png"
            alt="Spiral notebook spread with Beth ID portfolio badge and earphones"
            width={1735}
            height={1545}
            draggable={false}
            className="absolute top-0 select-none"
            style={{
              left: `${(185 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
              width: `${(1735 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
              height: `${(1545 / HOME_SECTIONS.about.height) * 100}%`,
            }}
          />

          {ABOUT_TEXT_LAYERS.map((layer, idx) => (
            <img
              key={layer.id}
              ref={(el) => {
                aboutTextRefs.current[idx] = el;
              }}
              src={layer.src}
              alt={layer.alt}
              width={layer.widthPx}
              height={layer.heightPx}
              draggable={false}
              data-about-text={layer.id}
              className="scroll-anim-layer absolute select-none"
              style={{
                left: `${(layer.leftPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
                top: `${(layer.topPx / HOME_SECTIONS.about.height) * 100}%`,
                width: `${(layer.widthPx / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
                height: `${(layer.heightPx / HOME_SECTIONS.about.height) * 100}%`,
              }}
            />
          ))}
        </div>

        {/* Floating pastel buttons around notebook */}
        <img
          ref={aboutButtonsRef}
          src="/assets/home_slices/about_buttons.png"
          alt="Pastel decorative buttons"
          width={450}
          height={1380}
          draggable={false}
          className="scroll-anim-layer pointer-events-none absolute z-[28] select-none"
          style={{
            left: `${(1350 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(190 / HOME_SECTIONS.about.height) * 100}%`,
            width: `${(450 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(1380 / HOME_SECTIONS.about.height) * 100}%`,
          }}
        />

        {/* "about me!" heading */}
        <img
          ref={aboutTitleRef}
          src="/assets/home_slices/about_title.png"
          alt="about me!"
          width={515}
          height={170}
          draggable={false}
          className="scroll-anim-layer pointer-events-none absolute z-[35] select-none"
          style={{
            left: `${(695 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(15 / HOME_SECTIONS.about.height) * 100}%`,
            width: `${(515 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(170 / HOME_SECTIONS.about.height) * 100}%`,
          }}
        />
      </section>

      {/* Section 4: Contact — Left elements slide in from left; Text fades paragraph by paragraph */}
      <section
        id="contact"
        aria-label={HOME_SECTIONS.contact.alt}
        ref={contactSectionRef}
        className="relative z-20 w-full scroll-mt-14 bg-[#252525] md:scroll-mt-[3.5vw]"
        style={{ aspectRatio: `${HOME_SECTIONS.contact.width} / ${HOME_SECTIONS.contact.height}` }}
      >
        {/* Left Collage Elements (folder, poster, keychain, ribbon, bunny plush) — glides smoothly in from LEFT */}
        <img
          ref={contactLeftRef}
          src="/assets/home_slices/contact_elements_left.png"
          alt="Elizabeth Tong portrait poster, kraft folder, beaded keychain, and bunny plush"
          width={1920}
          height={1047}
          draggable={false}
          className="scroll-anim-layer pointer-events-none absolute left-0 z-10 select-none"
          style={{
            top: `${(-121 / HOME_SECTIONS.contact.height) * 100}%`,
            width: '100%',
            height: `${(1047 / HOME_SECTIONS.contact.height) * 100}%`,
          }}
        />

        {/* Paragraph 1: "let's connect!" fades in first */}
        <img
          ref={contactStage1Ref}
          src="/assets/home_slices/contact_text_title.png"
          alt="let's connect!"
          width={420}
          height={248}
          draggable={false}
          data-contact-stage="1"
          className="scroll-anim-layer pointer-events-none absolute z-20 select-none"
          style={{
            left: `${(1315 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(162 / HOME_SECTIONS.contact.height) * 100}%`,
            width: `${(420 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(248 / HOME_SECTIONS.contact.height) * 100}%`,
          }}
        />

        {/* Paragraph 2: "say hi! i don't bite :)" + paragraph fades in second */}
        <img
          ref={contactStage2Ref}
          src="/assets/home_slices/contact_text_sayhi.png"
          alt="say hi! i don't bite :) don't be shy — drop a message if you would like to collaborate, need a creative brain, or just wanna chat!"
          width={475}
          height={143}
          draggable={false}
          data-contact-stage="2"
          className="scroll-anim-layer pointer-events-none absolute z-20 select-none"
          style={{
            left: `${(1325 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            top: `${(462 / HOME_SECTIONS.contact.height) * 100}%`,
            width: `${(475 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
            height: `${(143 / HOME_SECTIONS.contact.height) * 100}%`,
          }}
        />

        {/* Paragraph 3: Contact info (icons + interactive Email, LinkedIn, Behance, Linktree) fades in third */}
        <div
          ref={contactStage3Ref}
          data-contact-stage="3"
          className="scroll-anim-layer pointer-events-none absolute inset-0 z-30"
        >
          <img
            src="/assets/home_slices/contact_icons.png"
            alt=""
            aria-hidden="true"
            width={50}
            height={192}
            draggable={false}
            className="pointer-events-none absolute select-none"
            style={{
              left: `${(1328 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
              top: `${(656 / HOME_SECTIONS.contact.height) * 100}%`,
              width: `${(50 / PORTFOLIO_CANVAS_WIDTH) * 100}%`,
              height: `${(192 / HOME_SECTIONS.contact.height) * 100}%`,
            }}
          />

          {CONTACT_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              aria-label={link.ariaLabel}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="portfolio-contact-row pointer-events-auto"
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
          ))}
        </div>
      </section>
    </main>
  );
}

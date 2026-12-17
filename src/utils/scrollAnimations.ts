export type Direction4 = 'top' | 'left' | 'right' | 'bottom';

export interface ElementMotion {
  xPercent: number;
  yPercent: number;
  rotateDeg: number;
  scale: number;
  opacity: number;
}

export interface LandingElementMotion extends ElementMotion {
  direction: Direction4;
}

export interface FeaturedMotionState {
  title: ElementMotion;
  cards: ElementMotion[];
  charmsA: ElementMotion;
  charmsB: ElementMotion;
  allProjects: ElementMotion;
}

export interface AboutMotionState {
  title: ElementMotion;
  notebook: ElementMotion;
  receipt: ElementMotion;
  buttons: ElementMotion;
  textStages: Array<{
    opacity: number;
    yPercent: number;
    clipBottomPercent: number;
  }>;
}

export interface ContactMotionState {
  elementsLeft: ElementMotion;
  stage1Title: ElementMotion;
  stage2SayHi: ElementMotion;
  stage3Info: ElementMotion;
}

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function easeOutQuart(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 4);
}

export function smoothRange(value: number, start: number, end: number): number {
  if (end <= start) return value >= end ? 1 : 0;
  return easeOutCubic((value - start) / (end - start));
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * clamp01(t);
}

/**
 * Scroll progress specifically for the Landing section (`#home`).
 * Returns 0 when scrollY <= 0 and increases smoothly to 1 as the Landing section scrolls out of view.
 */
export function computeLandingScrollProgress(
  sectionTop: number,
  sectionHeight: number,
): number {
  if (sectionHeight <= 0) return 0;
  return clamp01(-sectionTop / (sectionHeight * 0.88));
}

/**
 * Continuous enter/settle progress [0..1] for lower sections (`#featured`, `#about`, `#contact`).
 * Reaches 1.0 cleanly both when the section's reading position enters the upper half of the viewport
 * AND whenever the section's bottom reaches the bottom of the viewport (vital for `#contact` at page end).
 */
export function computeSectionEnterProgress(
  rectTop: number,
  rectBottom: number,
  rectHeight: number,
  viewportHeight: number,
): number {
  if (viewportHeight <= 0 || rectHeight <= 0) return 1;

  // Trigger start cleanly as section enters viewport bottom; settle comfortably at natural stop or page bottom
  const startTop = viewportHeight * 0.98;
  const finishTop = Math.max(viewportHeight * 0.22, viewportHeight - rectHeight + 24);

  if (rectTop <= finishTop) return 1;
  if (rectBottom <= viewportHeight + 24) return 1;
  if (rectTop >= startTop) return 0;

  return clamp01((startTop - rectTop) / Math.max(1, startTop - finishTop));
}

/**
 * Full-span traverse progress [0..1] while a section passes through the viewport (ideal for continuous parallax).
 */
export function computeSectionTraverseProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number,
): number {
  const totalSpan = viewportHeight + rectHeight;
  if (totalSpan <= 0) return 0.5;
  return clamp01((viewportHeight - rectTop) / totalSpan);
}

export interface LandingSpec {
  direction: Direction4;
  introDistancePercent: number;
  scrollOutDistancePercent: number;
  scrollOutCrossPercent: number;
  scrollRotateDeg: number;
}

export const LANDING_MOTION_SPECS: Record<string, LandingSpec> = {
  chain: { direction: 'top', introDistancePercent: 48, scrollOutDistancePercent: 52, scrollOutCrossPercent: -10, scrollRotateDeg: -5 },
  starsLeft: { direction: 'top', introDistancePercent: 55, scrollOutDistancePercent: 62, scrollOutCrossPercent: -18, scrollRotateDeg: -10 },
  starRed: { direction: 'top', introDistancePercent: 75, scrollOutDistancePercent: 95, scrollOutCrossPercent: -8, scrollRotateDeg: 14 },
  pinkSnoopy: { direction: 'top', introDistancePercent: 52, scrollOutDistancePercent: 66, scrollOutCrossPercent: 10, scrollRotateDeg: 7 },
  lanyards: { direction: 'top', introDistancePercent: 44, scrollOutDistancePercent: 48, scrollOutCrossPercent: 12, scrollRotateDeg: 4 },
  camera: { direction: 'left', introDistancePercent: 42, scrollOutDistancePercent: 56, scrollOutCrossPercent: 6, scrollRotateDeg: -7 },
  snoopy: { direction: 'left', introDistancePercent: 48, scrollOutDistancePercent: 64, scrollOutCrossPercent: -10, scrollRotateDeg: -9 },
  doll: { direction: 'right', introDistancePercent: 48, scrollOutDistancePercent: 64, scrollOutCrossPercent: -8, scrollRotateDeg: 8 },
  rosie: { direction: 'right', introDistancePercent: 38, scrollOutDistancePercent: 48, scrollOutCrossPercent: 10, scrollRotateDeg: 5 },
  glasses: { direction: 'bottom', introDistancePercent: 56, scrollOutDistancePercent: 60, scrollOutCrossPercent: -14, scrollRotateDeg: -6 },
  cat: { direction: 'bottom', introDistancePercent: 54, scrollOutDistancePercent: 56, scrollOutCrossPercent: -4, scrollRotateDeg: -5 },
  bunny: { direction: 'bottom', introDistancePercent: 54, scrollOutDistancePercent: 58, scrollOutCrossPercent: 12, scrollRotateDeg: 6 },
};

/**
 * Computes motion for each Landing element.
 * - On page load (`introProgress` 0 -> 1): moves IN from all 4 directions (`top`, `left`, `right`, `bottom`) into resting collage.
 * - As user scrolls (`scrollProgress` 0 -> 1): smoothly glides OUT along those 4 directions (reversing seamlessly when scrolling up).
 * - Excludes `"beth's portfolio"` text and fixed Navbar completely.
 */
export function getLandingElementMotion(
  key: keyof typeof LANDING_MOTION_SPECS,
  introProgress: number,
  scrollProgress: number,
  reducedMotion = false,
): LandingElementMotion {
  const spec = LANDING_MOTION_SPECS[key];
  if (reducedMotion) {
    return {
      direction: spec.direction,
      xPercent: 0,
      yPercent: 0,
      rotateDeg: 0,
      scale: 1,
      opacity: 1,
    };
  }

  const intro = easeOutQuart(introProgress);
  const introOffset = 1 - intro;
  const scroll = Math.pow(clamp01(scrollProgress), 1.05);

  const dirVec: Record<Direction4, [number, number]> = {
    top: [0, -1],
    left: [-1, 0],
    right: [1, 0],
    bottom: [0, 1],
  };

  const [vx, vy] = dirVec[spec.direction];
  const combinedMagnitude =
    introOffset * spec.introDistancePercent + scroll * spec.scrollOutDistancePercent;

  // Cross-axis scatter only during scroll-out so load-in arrives cleanly along pure 4 directions
  const crossX = vy !== 0 ? scroll * spec.scrollOutCrossPercent : 0;
  const crossY = vx !== 0 ? scroll * spec.scrollOutCrossPercent : 0;

  return {
    direction: spec.direction,
    xPercent: vx * combinedMagnitude + crossX,
    yPercent: vy * combinedMagnitude + crossY,
    rotateDeg: introOffset * (spec.scrollRotateDeg * 0.45) + scroll * spec.scrollRotateDeg,
    scale: lerp(0.92, 1, intro) - scroll * 0.03,
    opacity: lerp(0, 1, smoothRange(introProgress, 0, 0.55)) * (1 - scroll * 0.35),
  };
}

/**
 * Recommended animation for Featured Works:
 * "Staggered Polaroid Desk-Drop + Dual-Layer Charm Parallax"
 */
export function getFeaturedMotionState(
  enterProgress: number,
  traverseProgress: number,
  reducedMotion = false,
): FeaturedMotionState {
  if (reducedMotion) {
    const rest: ElementMotion = { xPercent: 0, yPercent: 0, rotateDeg: 0, scale: 1, opacity: 1 };
    return {
      title: rest,
      cards: [rest, rest, rest, rest],
      charmsA: rest,
      charmsB: rest,
      allProjects: rest,
    };
  }

  const p = clamp01(enterProgress);
  const trav = clamp01(traverseProgress);

  const titleEase = smoothRange(p, 0.02, 0.45);
  const title: ElementMotion = {
    xPercent: lerp(-6, 0, titleEase),
    yPercent: lerp(14, 0, titleEase),
    rotateDeg: lerp(-1.5, 0, titleEase),
    scale: lerp(0.96, 1, titleEase),
    opacity: lerp(0.15, 1, titleEase),
  };

  // Staggered Polaroid card drop windows + subtle opposite tilt settling cleanly to 0deg
  const cardWindows: Array<[number, number, number]> = [
    [0.06, 0.56, -2.4], // Peak
    [0.16, 0.68, 2.2],  // NDP
    [0.26, 0.80, -2.0], // Seng
    [0.36, 0.92, 2.4],  // SA Tours
  ];

  const cards: ElementMotion[] = cardWindows.map(([start, end, initialTilt]) => {
    const t = smoothRange(p, start, end);
    return {
      xPercent: 0,
      yPercent: lerp(12, 0, t),
      rotateDeg: lerp(initialTilt, 0, t),
      scale: lerp(0.94, 1, t),
      opacity: lerp(0.12, 1, t),
    };
  });

  // Floating decorative stars & buttons drift gently with continuous scroll parallax
  const parallaxDrift = (trav - 0.5) * 2; // -1 .. +1
  const charmsA: ElementMotion = {
    xPercent: parallaxDrift * -1.4,
    yPercent: parallaxDrift * -5.5,
    rotateDeg: parallaxDrift * 4.5,
    scale: 1,
    opacity: lerp(0.45, 1, smoothRange(p, 0.05, 0.45)),
  };

  const charmsB: ElementMotion = {
    xPercent: parallaxDrift * 1.8,
    yPercent: parallaxDrift * 6.5,
    rotateDeg: parallaxDrift * -5.5,
    scale: 1,
    opacity: lerp(0.45, 1, smoothRange(p, 0.1, 0.55)),
  };

  const allProjEase = smoothRange(p, 0.58, 0.95);
  const allProjects: ElementMotion = {
    xPercent: lerp(6, 0, allProjEase),
    yPercent: lerp(18, 0, allProjEase),
    rotateDeg: 0,
    scale: 1,
    opacity: lerp(0, 1, allProjEase),
  };

  return { title, cards, charmsA, charmsB, allProjects };
}

/**
 * Recommended animation for About Me:
 * "Notebook Spread Settle + Receipt/Button Slide + Sequential Ink-Reveal Typography"
 */
export function getAboutMotionState(
  enterProgress: number,
  traverseProgress: number,
  reducedMotion = false,
): AboutMotionState {
  if (reducedMotion) {
    const rest: ElementMotion = { xPercent: 0, yPercent: 0, rotateDeg: 0, scale: 1, opacity: 1 };
    return {
      title: rest,
      notebook: rest,
      receipt: rest,
      buttons: rest,
      textStages: [
        { opacity: 1, yPercent: 0, clipBottomPercent: 0 },
        { opacity: 1, yPercent: 0, clipBottomPercent: 0 },
        { opacity: 1, yPercent: 0, clipBottomPercent: 0 },
        { opacity: 1, yPercent: 0, clipBottomPercent: 0 },
      ],
    };
  }

  const p = clamp01(enterProgress);
  const trav = clamp01(traverseProgress);

  const titleEase = smoothRange(p, 0.0, 0.36);
  const title: ElementMotion = {
    xPercent: 0,
    yPercent: lerp(16, 0, titleEase),
    rotateDeg: 0,
    scale: lerp(0.95, 1, titleEase),
    opacity: lerp(0.1, 1, titleEase),
  };

  const nbEase = smoothRange(p, 0.04, 0.54);
  const notebook: ElementMotion = {
    xPercent: 0,
    yPercent: lerp(4.5, 0, nbEase),
    rotateDeg: lerp(-0.9, 0, nbEase),
    scale: lerp(0.97, 1, nbEase),
    opacity: lerp(0.4, 1, nbEase),
  };

  // Receiptify slides softly out from behind the left edge of the notebook spread
  const rcEase = smoothRange(p, 0.22, 0.68);
  const receipt: ElementMotion = {
    xPercent: lerp(28, 0, rcEase),
    yPercent: lerp(4, 0, rcEase),
    rotateDeg: lerp(3.5, 0, rcEase),
    scale: 1,
    opacity: lerp(0, 1, smoothRange(p, 0.18, 0.45)),
  };

  // Buttons float softly with light foreground scroll depth
  const btnParallax = (trav - 0.5) * -4.2;
  const btnEase = smoothRange(p, 0.16, 0.65);
  const buttons: ElementMotion = {
    xPercent: lerp(6, 0, btnEase),
    yPercent: lerp(5, 0, btnEase) + btnParallax * 0.45,
    rotateDeg: lerp(4, 0, btnEase),
    scale: lerp(0.92, 1, btnEase),
    opacity: lerp(0.2, 1, btnEase),
  };

  // Sequential paragraph/section text reveal inside the notebook:
  // 1) Nice to meet you -> 2) Industry Projects -> 3) Experience -> 4) Education
  const textWindows: Array<[number, number]> = [
    [0.24, 0.56],
    [0.38, 0.70],
    [0.52, 0.84],
    [0.62, 0.94],
  ];

  const textStages = textWindows.map(([start, end]) => {
    const t = smoothRange(p, start, end);
    return {
      opacity: lerp(0, 1, smoothRange(p, start, start + (end - start) * 0.75)),
      yPercent: lerp(5.5, 0, t),
      clipBottomPercent: lerp(22, 0, t),
    };
  });

  return { title, notebook, receipt, buttons, textStages };
}

/**
 * Contact animation:
 * - Collage elements glide smoothly in from the LEFT side as the user scrolls.
 * - Text fades in strictly paragraph-by-paragraph:
 *   1st: `let's connect!`
 *   2nd: `say hi! i don't bite :)` + paragraph
 *   3rd: Contact info (icons + links)
 */
export function getContactMotionState(
  enterProgress: number,
  reducedMotion = false,
): ContactMotionState {
  if (reducedMotion) {
    const rest: ElementMotion = { xPercent: 0, yPercent: 0, rotateDeg: 0, scale: 1, opacity: 1 };
    return {
      elementsLeft: rest,
      stage1Title: rest,
      stage2SayHi: rest,
      stage3Info: rest,
    };
  }

  const p = clamp01(enterProgress);

  const leftEase = smoothRange(p, 0.0, 0.65);
  const elementsLeft: ElementMotion = {
    xPercent: lerp(-12, 0, leftEase),
    yPercent: 0,
    rotateDeg: lerp(-1.2, 0, leftEase),
    scale: 1,
    opacity: lerp(0.15, 1, smoothRange(p, 0.0, 0.45)),
  };

  // Stage 1: "let's connect!" fades in first
  const s1 = smoothRange(p, 0.08, 0.34);
  const stage1Title: ElementMotion = {
    xPercent: 0,
    yPercent: lerp(9, 0, s1),
    rotateDeg: 0,
    scale: 1,
    opacity: lerp(0, 1, s1),
  };

  // Stage 2: "say hi! i don't bite :)" + paragraph fades in second
  const s2 = smoothRange(p, 0.34, 0.62);
  const stage2SayHi: ElementMotion = {
    xPercent: 0,
    yPercent: lerp(14, 0, s2),
    rotateDeg: 0,
    scale: 1,
    opacity: lerp(0, 1, s2),
  };

  // Stage 3: Contact icons & interactive links fade in third
  const s3 = smoothRange(p, 0.62, 0.92);
  const stage3Info: ElementMotion = {
    xPercent: 0,
    yPercent: lerp(12, 0, s3),
    rotateDeg: 0,
    scale: 1,
    opacity: lerp(0, 1, s3),
  };

  return { elementsLeft, stage1Title, stage2SayHi, stage3Info };
}

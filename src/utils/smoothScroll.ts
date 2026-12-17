export const SCROLL_LERP_FACTOR = 0.08;
export const SCROLL_SETTLE_THRESHOLD_PX = 0.35;

export interface SmoothScrollController {
  scrollToY: (targetY: number) => void;
  jumpToY: (targetY: number) => void;
  destroy: () => void;
}

/** Linear interpolation between `current` and `target` by factor `alpha` (default 0.08). */
export function lerpValue(current: number, target: number, alpha = SCROLL_LERP_FACTOR): number {
  return current + (target - current) * alpha;
}

/** Normalizes `alpha` across variable display refresh rates while keeping 0.08 exact at 60Hz. */
export function getFrameLerpAlpha(dtMs: number, baseAlpha = SCROLL_LERP_FACTOR): number {
  if (dtMs <= 0) return baseAlpha;
  const frameRatio = Math.min(2.5, Math.max(0.4, dtMs / (1000 / 60)));
  return 1 - Math.pow(1 - baseAlpha, frameRatio);
}

/** Clamps a scroll target smoothly within `[0, maxScrollY]`. */
export function clampScrollTarget(targetY: number, maxScrollY: number): number {
  const safeMax = Math.max(0, maxScrollY);
  if (!Number.isFinite(targetY) || targetY <= 0) return 0;
  if (targetY >= safeMax) return safeMax;
  return targetY;
}

/** Converts WheelEvent deltaY across pixel, line, and page modes to CSS pixels. */
export function normalizeWheelDelta(
  deltaY: number,
  deltaMode: number,
  viewportHeight: number
): number {
  if (deltaMode === 1) return deltaY * 32;
  if (deltaMode === 2) return deltaY * Math.max(1, viewportHeight);
  return deltaY;
}

/** Computes whether custom desktop wheel easing should engage (preserves mobile touch & reduced motion). */
export function shouldUseSmoothWheelScroll(
  prefersReducedMotion: boolean,
  hasCoarsePointer: boolean
): boolean {
  return !prefersReducedMotion && !hasCoarsePointer;
}

const KEYBOARD_SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

function canInnerElementScroll(target: EventTarget | null, deltaY: number): boolean {
  if (!(target instanceof Element)) return false;
  let el: Element | null = target;
  while (el && el !== document.documentElement && el !== document.body) {
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    if (
      (overflowY === 'auto' || overflowY === 'scroll') &&
      el.scrollHeight > el.clientHeight + 1
    ) {
      if (deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) {
        return true;
      }
      if (deltaY < 0 && el.scrollTop > 1) {
        return true;
      }
    }
    el = el.parentElement;
  }
  return false;
}

export function createSmoothScrollController(): SmoothScrollController {
  let currentY = window.scrollY;
  let targetY = window.scrollY;
  let rafId = 0;
  let lastTs = 0;
  let lastAppliedY = window.scrollY;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarsePointerQuery = window.matchMedia('(hover: none) and (pointer: coarse)');

  const getMaxScrollY = () =>
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  const stopRaf = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastTs = 0;
  };

  const isEnabled = () =>
    shouldUseSmoothWheelScroll(reducedMotionQuery.matches, coarsePointerQuery.matches);

  const tick = (now: number) => {
    const dtMs = lastTs ? now - lastTs : 1000 / 60;
    lastTs = now;

    // Re-clamp target in case images or dynamic content changed document height mid-glide
    targetY = clampScrollTarget(targetY, getMaxScrollY());

    const alpha = getFrameLerpAlpha(dtMs, SCROLL_LERP_FACTOR);
    currentY = lerpValue(currentY, targetY, alpha);

    if (Math.abs(targetY - currentY) <= SCROLL_SETTLE_THRESHOLD_PX) {
      currentY = targetY;
      lastAppliedY = Math.round(currentY);
      window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior });
      stopRaf();
      return;
    }

    lastAppliedY = Math.round(currentY);
    window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior });
    rafId = window.requestAnimationFrame(tick);
  };

  const ensureRafRunning = () => {
    if (!rafId) {
      lastTs = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  };

  const handleWheel = (e: WheelEvent) => {
    if (!isEnabled()) return;
    if (e.ctrlKey || e.metaKey) return; // preserve browser pinch-zoom
    if (e.defaultPrevented) return;

    const deltaPx = normalizeWheelDelta(e.deltaY, e.deltaMode, window.innerHeight);
    if (deltaPx === 0) return;
    if (canInnerElementScroll(e.target, deltaPx)) return;

    e.preventDefault();

    if (!rafId) {
      currentY = window.scrollY;
      targetY = window.scrollY;
    }

    targetY = clampScrollTarget(targetY + deltaPx, getMaxScrollY());
    ensureRafRunning();
  };

  const handleScroll = () => {
    const actualY = window.scrollY;
    if (!rafId || Math.abs(actualY - lastAppliedY) > 3) {
      // External native scroll (scrollbar drag, keyboard, touch, anchor jump) — sync cleanly
      if (rafId && Math.abs(actualY - lastAppliedY) > 3) {
        stopRaf();
      }
      currentY = actualY;
      targetY = actualY;
      lastAppliedY = Math.round(actualY);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (KEYBOARD_SCROLL_KEYS.has(e.key)) {
      stopRaf();
      currentY = window.scrollY;
      targetY = window.scrollY;
    }
  };

  const handleTouchStart = () => {
    stopRaf();
    currentY = window.scrollY;
    targetY = window.scrollY;
  };

  const handlePointerDown = (e: PointerEvent) => {
    // Release active momentum immediately if grabbing scrollbar track or starting interaction
    if (e.clientX >= document.documentElement.clientWidth - 24) {
      stopRaf();
      currentY = window.scrollY;
      targetY = window.scrollY;
    }
  };

  const handleResize = () => {
    const maxY = getMaxScrollY();
    targetY = clampScrollTarget(targetY, maxY);
    currentY = clampScrollTarget(currentY, maxY);
  };

  const handlePrefChange = () => {
    if (!isEnabled()) {
      stopRaf();
      currentY = window.scrollY;
      targetY = window.scrollY;
    }
  };

  window.addEventListener('wheel', handleWheel, { passive: false });
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('keydown', handleKeyDown, { passive: true });
  window.addEventListener('touchstart', handleTouchStart, { passive: true });
  window.addEventListener('pointerdown', handlePointerDown, { passive: true });
  window.addEventListener('resize', handleResize, { passive: true });
  reducedMotionQuery.addEventListener('change', handlePrefChange);
  coarsePointerQuery.addEventListener('change', handlePrefChange);

  return {
    scrollToY: (nextY: number) => {
      const clamped = clampScrollTarget(nextY, getMaxScrollY());
      if (!isEnabled()) {
        stopRaf();
        currentY = clamped;
        targetY = clamped;
        lastAppliedY = Math.round(clamped);
        window.scrollTo({ top: clamped, behavior: 'auto' });
        return;
      }
      if (!rafId) {
        currentY = window.scrollY;
      }
      targetY = clamped;
      ensureRafRunning();
    },
    jumpToY: (nextY: number) => {
      stopRaf();
      const clamped = clampScrollTarget(nextY, getMaxScrollY());
      currentY = clamped;
      targetY = clamped;
      lastAppliedY = Math.round(clamped);
      window.scrollTo({ top: clamped, behavior: 'auto' });
    },
    destroy: () => {
      stopRaf();
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
      reducedMotionQuery.removeEventListener('change', handlePrefChange);
      coarsePointerQuery.removeEventListener('change', handlePrefChange);
    },
  };
}

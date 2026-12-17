import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LANDING_MOTION_SPECS,
  computeLandingScrollProgress,
  computeSectionEnterProgress,
  getAboutMotionState,
  getContactMotionState,
  getFeaturedMotionState,
  getLandingElementMotion,
} from './scrollAnimations';

test('Landing elements cover all 4 outer directions and remain stationary at resting load', () => {
  const dirs = new Set(Object.values(LANDING_MOTION_SPECS).map((s) => s.direction));
  assert.deepEqual([...dirs].sort(), ['bottom', 'left', 'right', 'top']);

  // Before intro finishes (intro=0, scroll=0), each direction starts off its respective edge
  assert.ok(getLandingElementMotion('pinkSnoopy', 0, 0).yPercent < 0);
  assert.ok(getLandingElementMotion('camera', 0, 0).xPercent < 0);
  assert.ok(getLandingElementMotion('rosie', 0, 0).xPercent > 0);
  assert.ok(getLandingElementMotion('cat', 0, 0).yPercent > 0);

  // At rest (intro=1, scroll=0), every element sits cleanly at (0, 0)
  for (const key of Object.keys(LANDING_MOTION_SPECS)) {
    const rest = getLandingElementMotion(key, 1, 0);
    assert.equal(rest.xPercent, 0);
    assert.equal(rest.yPercent, 0);
    assert.equal(rest.opacity, 1);
  }
});

test('Landing elements scatter smoothly into all 4 directions as user scrolls down', () => {
  const p = computeLandingScrollProgress(-540, 1080);
  assert.ok(p > 0.5 && p < 0.7);

  assert.ok(getLandingElementMotion('lanyards', 1, p).yPercent < -10);
  assert.ok(getLandingElementMotion('snoopy', 1, p).xPercent < -10);
  assert.ok(getLandingElementMotion('doll', 1, p).xPercent > 10);
  assert.ok(getLandingElementMotion('bunny', 1, p).yPercent > 10);
});

test('Featured Works Polaroids stagger sequentially and settle cleanly to 0deg at rest', () => {
  const mid = getFeaturedMotionState(0.45, 0.5);
  // First Polaroid (Peak) should be closer to settled opacity than last Polaroid (SA Tours)
  assert.ok(mid.cards[0].opacity > mid.cards[3].opacity);

  const done = getFeaturedMotionState(1, 0.5);
  for (const card of done.cards) {
    assert.equal(card.yPercent, 0);
    assert.equal(card.rotateDeg, 0);
    assert.equal(card.scale, 1);
    assert.equal(card.opacity, 1);
  }
});

test('About Me text sections reveal sequentially and finish cleanly at rest', () => {
  const mid = getAboutMotionState(0.55, 0.5);
  // Intro must lead Projects, which leads Experience, which leads Education
  assert.ok(mid.textStages[0].opacity >= mid.textStages[1].opacity);
  assert.ok(mid.textStages[1].opacity >= mid.textStages[2].opacity);
  assert.ok(mid.textStages[2].opacity >= mid.textStages[3].opacity);
  // Receipt starts tucked right (+x) before sliding left into position
  const early = getAboutMotionState(0.25, 0.25);
  assert.ok(early.receipt.xPercent > 0);

  const done = getAboutMotionState(1, 0.5);
  for (const stage of done.textStages) {
    assert.equal(stage.opacity, 1);
    assert.equal(stage.yPercent, 0);
    assert.equal(stage.clipBottomPercent, 0);
  }
});

test('Contact left elements glide from left and 3 text stages fade in paragraph-by-paragraph', () => {
  const early = getContactMotionState(0.28);
  assert.ok(early.elementsLeft.xPercent < 0, 'Contact collage should enter from negative X (left)');
  assert.ok(early.stage1Title.opacity > 0, "Stage 1 (let's connect!) fades in first");
  assert.equal(early.stage2SayHi.opacity, 0, 'Stage 2 stays hidden while Stage 1 leads');
  assert.equal(early.stage3Info.opacity, 0, 'Stage 3 stays hidden until Stage 2 reveals');

  const mid = getContactMotionState(0.56);
  assert.equal(mid.stage1Title.opacity, 1);
  assert.ok(mid.stage2SayHi.opacity > 0 && mid.stage2SayHi.opacity < 1);
  assert.equal(mid.stage3Info.opacity, 0);

  const late = getContactMotionState(0.78);
  assert.equal(late.stage1Title.opacity, 1);
  assert.equal(late.stage2SayHi.opacity, 1);
  assert.ok(late.stage3Info.opacity > 0 && late.stage3Info.opacity < 1);

  const settled = getContactMotionState(1);
  assert.equal(settled.elementsLeft.xPercent, 0);
  assert.equal(settled.stage1Title.opacity, 1);
  assert.equal(settled.stage2SayHi.opacity, 1);
  assert.equal(settled.stage3Info.opacity, 1);
});

test('computeSectionEnterProgress reaches 1.0 when section bottom reaches viewport bottom (footer reach)', () => {
  // Simulates Contact at bottom of page on 1440x900 where Contact height=695px, rectTop=205, rectBottom=900
  assert.equal(computeSectionEnterProgress(205, 900, 695, 900), 1);
  // Before entering viewport bottom, progress is 0
  assert.equal(computeSectionEnterProgress(960, 1655, 695, 900), 0);
});

test('Reduced motion resolves immediately to exact resting coordinates', () => {
  const lp = getLandingElementMotion('camera', 0, 0.8, true);
  assert.equal(lp.xPercent, 0);
  assert.equal(lp.opacity, 1);

  const ct = getContactMotionState(0.1, true);
  assert.equal(ct.elementsLeft.xPercent, 0);
  assert.equal(ct.stage3Info.opacity, 1);
});

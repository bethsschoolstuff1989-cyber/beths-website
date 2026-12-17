import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SCROLL_LERP_FACTOR,
  clampScrollTarget,
  getFrameLerpAlpha,
  lerpValue,
  normalizeWheelDelta,
  shouldUseSmoothWheelScroll,
} from './smoothScroll';

test('SCROLL_LERP_FACTOR is set to 0.08 and lerpValue eases smoothly toward target', () => {
  assert.equal(SCROLL_LERP_FACTOR, 0.08);
  assert.equal(lerpValue(0, 100, SCROLL_LERP_FACTOR), 8);

  // Simulate repeated frames after stopping scroll input — should decelerate monotonically
  let pos = 0;
  const target = 500;
  let prevStep = Infinity;
  for (let i = 0; i < 40; i++) {
    const next = lerpValue(pos, target, SCROLL_LERP_FACTOR);
    const step = next - pos;
    assert.ok(step > 0 && step < prevStep, 'step must monotonically decrease during glide');
    prevStep = step;
    pos = next;
  }
  assert.ok(pos > 475 && pos < 500);
});

test('getFrameLerpAlpha matches 0.08 exactly at 60Hz and adapts smoothly at 120Hz', () => {
  const alpha60 = getFrameLerpAlpha(1000 / 60, SCROLL_LERP_FACTOR);
  assert.ok(Math.abs(alpha60 - 0.08) < 1e-6);

  const alpha120 = getFrameLerpAlpha(1000 / 120, SCROLL_LERP_FACTOR);
  assert.ok(alpha120 > 0.039 && alpha120 < 0.042);
});

test('clampScrollTarget keeps scroll targets strictly within [0, maxScrollY]', () => {
  assert.equal(clampScrollTarget(-120, 2000), 0);
  assert.equal(clampScrollTarget(2450, 2000), 2000);
  assert.equal(clampScrollTarget(850, 2000), 850);
  assert.equal(clampScrollTarget(Number.NaN, 2000), 0);
});

test('normalizeWheelDelta converts line and page modes to pixels', () => {
  assert.equal(normalizeWheelDelta(120, 0, 900), 120);
  assert.equal(normalizeWheelDelta(3, 1, 900), 96);
  assert.equal(normalizeWheelDelta(1, 2, 900), 900);
});

test('shouldUseSmoothWheelScroll preserves mobile touch and reduced-motion accessibility', () => {
  assert.equal(shouldUseSmoothWheelScroll(false, false), true);
  assert.equal(shouldUseSmoothWheelScroll(true, false), false);
  assert.equal(shouldUseSmoothWheelScroll(false, true), false);
});

import { describe, it, expect } from 'vitest';
import { advanceSpring } from '@/features/brand-3d/journey-transition';
import { localeAvailable } from '@/config/locales';
import { routes, publishedRoutes, publicPath } from '@/config/routes';
import { currentPublication } from '@/config/publication';
describe('interruptible sculpture response', () => {
  it('approaches a reservation smoothly and settles inside the intended cinematic interval', () => {
    let state = { value: 0, velocity: 0 };
    state = advanceSpring(state, 1, 1 / 60);
    expect(state.value).toBeGreaterThan(0);
    expect(state.value).toBeLessThan(0.01);
    for (let i = 1; i < 96; i++) {
      const next = advanceSpring(state, 1, 1 / 60);
      expect(next.value).toBeGreaterThanOrEqual(state.value);
      expect(next.value).toBeLessThanOrEqual(1);
      state = next;
    }
    expect(state.value).toBeGreaterThan(0.999);
  });
  it('preserves velocity and continuity when a scroll destination reverses', () => {
    let state = { value: 0, velocity: 0 };
    for (let i = 0; i < 15; i++) state = advanceSpring(state, 1, 1 / 60);
    const reversed = advanceSpring(state, 0, 1 / 60);
    expect(Math.abs(reversed.value - state.value)).toBeLessThan(0.08);
    expect(reversed.value).not.toBe(0);
    for (let i = 0; i < 120; i++) state = advanceSpring(state, 0, 1 / 60);
    expect(Math.abs(state.value)).toBeLessThan(0.001);
  });
  it('has consistent elapsed-time response at 30Hz and 120Hz and clamps background gaps', () => {
    const run = (hz: number) => {
      let state = { value: 0, velocity: 0 };
      for (let i = 0; i < hz; i++) state = advanceSpring(state, 1, 1 / hz);
      return state.value;
    };
    expect(run(30)).toBeCloseTo(run(120), 7);
    expect(advanceSpring({ value: 0, velocity: 0 }, 1, 10)).toEqual(
      advanceSpring({ value: 0, velocity: 0 }, 1, 0.05),
    );
  });
});
describe('English review and production boundary', () => {
  it('allows both approved locales in production and review', () => {
    for (const stage of ['local', 'test', 'preview'] as const)
      expect(localeAvailable('en', stage)).toBe(true);
    expect(localeAvailable('en', 'production')).toBe(true);
    expect(localeAvailable('ar', 'production')).toBe(true);
  });
  it('publishes every approved equivalent only in the production indexing policy', () => {
    for (const id of Object.keys(routes) as (keyof typeof routes)[]) {
      expect(routes[id].translationApproved).toBe(true);
      expect(publicPath(id, 'en')).toBe(routes[id].en);
    }
    expect(publishedRoutes('en')).toHaveLength(6);
    expect(
      currentPublication({ stage: 'production', origin: 'https://pionexs.com' }).paths,
    ).toHaveLength(12);
    expect(currentPublication({ stage: 'preview', origin: 'https://pionexs.com' }).paths).toEqual(
      [],
    );
  });
});

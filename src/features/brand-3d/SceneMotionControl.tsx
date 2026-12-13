'use client';
import type { Locale } from '@/config/locales';
import { labels } from '@/content/ui';
import { useEffect, useSyncExternalStore } from 'react';
import { motionPaused, setMotionPaused, subscribeMotionPreference } from './motion-preference';
const serverPaused = () => false;
const hydratedSnapshot = () => true;
const subscribeHydrated = () => () => {};
function subscribeReduced(listener: () => void) {
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}
const reducedSnapshot = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export function SceneMotionControl({ locale = 'ar' }: { locale?: Locale }) {
  const hydrated = useSyncExternalStore(subscribeHydrated, hydratedSnapshot, serverPaused);
  const paused = useSyncExternalStore(subscribeMotionPreference, motionPaused, serverPaused);
  const reduced = useSyncExternalStore(subscribeReduced, reducedSnapshot, serverPaused);
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.home-opening');
    if (root) root.dataset.autonomous = reduced ? 'reduced' : paused ? 'paused' : 'running';
  }, [paused, reduced]);
  return (
    <details className="footer-preferences" hidden={!hydrated}>
      <summary>{labels(locale).preferences}</summary>
      <button
        className="scene-motion-control"
        hidden={!hydrated}
        type="button"
        aria-label={labels(locale).pause}
        aria-pressed={paused || reduced}
        disabled={reduced}
        onClick={() => setMotionPaused(!paused)}
      >
        <span className="motion-control-icon" aria-hidden="true" />
        <span className="motion-control-label" aria-hidden="true">
          {reduced || paused ? labels(locale).paused : labels(locale).pauseLabel}
        </span>
      </button>
    </details>
  );
}

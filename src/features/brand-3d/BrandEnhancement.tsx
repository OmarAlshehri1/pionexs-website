'use client';

import { useEffect, useRef, useState } from 'react';
import { sceneQuality } from './quality';
import type { SceneReview } from './art-direction';

let releaseActiveScene: (() => void) | undefined;

type ResourceNavigator = Navigator & {
  deviceMemory?: number;
  connection?: EventTarget & { saveData?: boolean };
};

/** Tiny client gate: Three/Fiber never enter the initial server/content dependency graph. */
export function BrandEnhancement({ review }: { review?: SceneReview }) {
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const hints = navigator as ResourceNavigator;
    const change = () => setRevision((value) => value + 1);
    motion.addEventListener('change', change);
    hints.connection?.addEventListener('change', change);
    return () => {
      motion.removeEventListener('change', change);
      hints.connection?.removeEventListener('change', change);
    };
  }, []);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = canvas?.closest<HTMLElement>('.brand-presentation');
    if (!canvas || !stage) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const navigatorHints = navigator as ResourceNavigator;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    let ownedContext: WebGL2RenderingContext | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let idle: number | undefined;
    let generation = 0;
    let inView = false;
    let started = false;
    const reset = () => {
      generation++;
      started = false;
      if (releaseActiveScene === reset) releaseActiveScene = undefined;
      if (dispose) dispose();
      else if (ownedContext && !ownedContext.isContextLost())
        ownedContext.getExtension('WEBGL_lose_context')?.loseContext();
      ownedContext = null;
      dispose = undefined;
      stage.dataset.scene = 'static';
      if (timer) clearTimeout(timer);
      if (idle !== undefined) window.cancelIdleCallback(idle);
    };
    const start = async () => {
      if (started || cancelled || !inView || document.hidden) return;
      const quality = sceneQuality({
        reducedMotion: motion.matches,
        saveData: navigatorHints.connection?.saveData ?? false,
        ...(navigatorHints.deviceMemory !== undefined
          ? { memory: navigatorHints.deviceMemory }
          : {}),
        cores: navigator.hardwareConcurrency,
        mobile: matchMedia('(max-width: 767px), (pointer: coarse)').matches,
        pixelRatio: devicePixelRatio,
      });
      if (!quality) return;
      started = true;
      const version = ++generation;
      let context: WebGL2RenderingContext | null = null;
      try {
        releaseActiveScene?.();
        releaseActiveScene = reset;
        // Use this exact context in Three; no throwaway probe or second GPU context.
        context = canvas.getContext('webgl2', {
          alpha: true,
          antialias: true,
          powerPreference: 'low-power',
        });
        ownedContext = context;
        if (!context) {
          stage.dataset.scene = 'unavailable';
          return;
        }
        stage.dataset.scene = 'loading';
        performance.mark('brand-scene-import');
        const { mountSculpture } = await import('./sculpture-scene');
        if (cancelled || version !== generation) {
          if (!context.isContextLost()) context.getExtension('WEBGL_lose_context')?.loseContext();
          return;
        }
        const cleanup = await mountSculpture(
          canvas,
          context,
          stage.dataset.sceneProfile === 'legal' ? { low: true, dpr: 1 } : quality,
          review,
        );
        if (cancelled || version !== generation) cleanup();
        else dispose = cleanup;
      } catch {
        if (context && !context.isContextLost())
          context.getExtension('WEBGL_lose_context')?.loseContext();
        if (!cancelled && version === generation) stage.dataset.scene = 'failed';
      }
    };
    const schedule = () => {
      // Wait for the document load and an idle opportunity; SVG/Arabic remain immediate.
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        if ('requestIdleCallback' in window)
          idle = window.requestIdleCallback(() => void start(), { timeout: 1500 });
        else void start();
      }, 750);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry?.isIntersecting ?? false;
        if (inView) schedule();
      },
      { rootMargin: '80px' },
    );
    observer.observe(stage);
    stage.dataset.scene = 'static';
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    document.addEventListener('visibilitychange', schedule);
    return () => {
      cancelled = true;
      reset();
      observer.disconnect();
      window.removeEventListener('load', schedule);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, [review, revision]);
  return (
    <div className="sculpture-viewport" aria-hidden="true">
      <canvas key={revision} ref={canvasRef} className="sculpture-canvas" aria-hidden="true" />
    </div>
  );
}

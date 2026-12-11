export type ChoreographyConcept = 'threshold' | 'recede';
export const motion = {
  duration: 820,
  mobileDuration: 430,
  stagger: 85,
  mobileStagger: 45,
  ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
  scrubDuration: 1000,
} as const;
export function clampProgress(value: number) {
  return Math.max(0, Math.min(1, value));
}
export function viewportProgress(top: number, height: number, y: number, viewport: number) {
  return clampProgress((y + viewport * 0.85 - top) / (height + viewport * 0.35));
}
/** Bounded original-symbol poses; never alter geometry or material. */
export function sculptureChoreography(
  progress: number,
  mobile: boolean,
  concept: ChoreographyConcept,
) {
  const p = clampProgress(progress);
  const eased = p * p * (3 - 2 * p);
  return concept === 'threshold'
    ? {
        x: eased * 0.12,
        y: -eased * (mobile ? 0.16 : 0.38),
        z: eased * 0.035,
        offsetY: -eased * (mobile ? 0.12 : 0.9),
        scale: 1 - eased * (mobile ? 0.08 : 0.16),
      }
    : {
        x: -eased * 0.08,
        y: eased * (mobile ? 0.25 : 0.65),
        z: -eased * 0.04,
        offsetY: -eased * 0.22,
        scale: 1 - eased * (mobile ? 0.16 : 0.32),
      };
}

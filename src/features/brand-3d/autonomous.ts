export type IdleDirection = 'suspended' | 'drift';
/** World-space offsets stay inside the drawing region; no DOM layout work per frame. */
export function autonomousPose(
  seconds: number,
  direction: IdleDirection = 'suspended',
  low = false,
) {
  const cycle = direction === 'suspended' ? 8.4 : 6.2;
  const phase = (seconds * Math.PI * 2) / (low ? cycle * 1.25 : cycle);
  const amplitude = (direction === 'suspended' ? 1 : 1.3) * (low ? 0.6 : 1);
  return {
    offsetX: Math.sin(phase * 0.83) * 0.045 * amplitude,
    offsetY: Math.sin(phase) * 0.085 * amplitude,
    x: Math.sin(phase * 0.71) * 0.012 * amplitude,
    y: Math.sin(phase * 0.91) * 0.065 * amplitude,
    z: Math.sin(phase * 0.63) * 0.008 * amplitude,
  };
}

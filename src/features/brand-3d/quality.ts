export type Capacity = {
  reducedMotion: boolean;
  saveData: boolean;
  memory?: number;
  cores?: number;
  mobile: boolean;
  pixelRatio: number;
};

/** Capability signals are optional hints, never browser-name gates. */
export function sceneQuality(capacity: Capacity) {
  if (capacity.reducedMotion || capacity.saveData || (capacity.memory ?? 8) <= 2) return null;
  const low = capacity.mobile || (capacity.cores ?? 8) <= 4;
  return { low, dpr: Math.min(capacity.pixelRatio, low ? 1.15 : 1.5) };
}

export function introductoryPose(
  pointerX: number,
  pointerY: number,
  progress: number,
  mobile: boolean,
) {
  const clamp = (value: number) => Math.max(-1, Math.min(1, value));
  const scroll = Math.max(0, Math.min(1, progress));
  return {
    x: 0.055 + (mobile ? 0 : clamp(pointerY) * 0.045) + scroll * 0.045,
    y: -0.26 + (mobile ? 0 : clamp(pointerX) * 0.11) + scroll * 0.12,
    z: -0.025,
    offsetY: scroll * 0.12,
  };
}

/** Same response at 30/60/120Hz; clamp long background gaps. */
export function dampPose(current: number, target: number, delta: number) {
  return target + (current - target) * Math.exp(-6 * Math.min(delta, 0.05));
}

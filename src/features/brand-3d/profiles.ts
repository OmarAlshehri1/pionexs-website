/** Shared scene, distinct route poses; no alternate marks or geometry. */
export type SceneProfile = 'home' | 'about' | 'services' | 'contact' | 'legal';
export const sceneProfiles = {
  home: { ambient: true, pitch: 0, yaw: 0, selectionYaw: 0 },
  about: { ambient: true, pitch: -0.12, yaw: 0.08, selectionYaw: 0 },
  services: { ambient: true, pitch: 0.025, yaw: 0, selectionYaw: 0.09 },
  contact: { ambient: true, pitch: 0, yaw: -0.18, selectionYaw: 0 },
  legal: { ambient: false, pitch: 0, yaw: -0.06, selectionYaw: 0 },
} as const;
export function sceneProfile(value?: string): SceneProfile {
  return value && Object.hasOwn(sceneProfiles, value) ? (value as SceneProfile) : 'home';
}

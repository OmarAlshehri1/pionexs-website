/** A session-local decorative-motion preference, shared by the tiny control and lazy scene. */
const key = 'pionexs:autonomous-paused';
const eventName = 'pionexs-sculpture-motion';
let fallback = false;
export function motionPaused() {
  try {
    const saved = sessionStorage.getItem(key);
    return saved === null ? fallback : saved === 'true';
  } catch {
    return fallback;
  }
}
export function setMotionPaused(paused: boolean) {
  fallback = paused;
  try {
    sessionStorage.setItem(key, String(paused));
  } catch {
    /* Storage is optional. */
  }
  window.dispatchEvent(new Event(eventName));
}
export function subscribeMotionPreference(listener: () => void) {
  window.addEventListener(eventName, listener);
  return () => window.removeEventListener(eventName, listener);
}

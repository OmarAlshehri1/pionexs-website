/** One event-driven frame shared by DOM choreography, navigation and the lazy scene. */
export type ScrollSample = { y: number; height: number; width: number; documentHeight: number };
type Listener = (sample: ScrollSample) => void;
const listeners = new Set<Listener>();
let frame = 0;
let documentHeight = 0;
let resize: ResizeObserver | undefined;
function sample() {
  frame = 0;
  if (document.hidden) return;
  const value = { y: scrollY, height: innerHeight, width: innerWidth, documentHeight };
  listeners.forEach((listener) => listener(value));
}
function schedule() {
  if (!frame && !document.hidden) frame = requestAnimationFrame(sample);
}
export function subscribeScroll(listener: Listener) {
  if (!listeners.size) {
    documentHeight = document.documentElement.scrollHeight;
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);
    resize = new ResizeObserver(() => {
      documentHeight = document.documentElement.scrollHeight;
      schedule();
    });
    resize.observe(document.body);
  }
  listeners.add(listener);
  schedule();
  return () => {
    listeners.delete(listener);
    if (listeners.size) return;
    cancelAnimationFrame(frame);
    frame = 0;
    resize?.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    document.removeEventListener('visibilitychange', schedule);
  };
}

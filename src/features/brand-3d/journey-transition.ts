export type Spring = { value: number; velocity: number };
/** Exact critically damped response. Velocity survives an interrupted/reversed target. */
export function advanceSpring(
  state: Spring,
  target: number,
  seconds: number,
  smoothTime = 0.34,
): Spring {
  const dt = Math.max(0, Math.min(seconds, 0.05));
  const omega = 2 / smoothTime;
  const offset = state.value - target;
  const temporary = (state.velocity + omega * offset) * dt;
  const decay = Math.exp(-omega * dt);
  return {
    value: target + (offset + temporary) * decay,
    velocity: (state.velocity - omega * temporary) * decay,
  };
}
export const clampJourney = (value: number) => Math.max(0, Math.min(1, value));

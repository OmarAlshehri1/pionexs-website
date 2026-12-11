export interface SectionPosition {
  readonly id: string;
  readonly top: number;
  readonly bottom: number;
}

/** Latest section entering the reading area stays current through its following footer/gap. */
export function activeSectionId(positions: readonly SectionPosition[], viewportHeight: number) {
  return positions.filter(({ top }) => top <= viewportHeight * 0.72).at(-1)?.id ?? positions[0]?.id;
}

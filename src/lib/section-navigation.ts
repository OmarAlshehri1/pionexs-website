export interface SectionPosition {
  readonly id: string;
  readonly top: number;
  readonly bottom: number;
}

/** Later sections become current when their content enters the reading area. */
export function activeSectionId(positions: readonly SectionPosition[], viewportHeight: number) {
  return (
    positions.filter(({ top, bottom }) => top <= viewportHeight * 0.72 && bottom > 0).at(-1)?.id ??
    positions[0]?.id
  );
}

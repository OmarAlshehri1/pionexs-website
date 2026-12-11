/** Keep source wording intact while marking embedded Latin names/technical terms for readers. */
export function SourceText({ children }: { children: string }) {
  return children
    .split(/(Pioneers law & healthcare|Pionexs|Cookies|\bISP\b|\bIP\b|inf@pionexs\.com)/g)
    .map((part, index) =>
      /^[A-Za-z]/.test(part) ? (
        <bdi lang="en" key={index}>
          {part}
        </bdi>
      ) : (
        part
      ),
    );
}

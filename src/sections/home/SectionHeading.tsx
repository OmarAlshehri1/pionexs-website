import { homeSections, type HomeSectionId } from '@/content/ar/home';

/** Shared label/number treatment; each section keeps its own editorial composition. */
export function SectionHeading({ section }: { section: HomeSectionId }) {
  const index = homeSections.findIndex(({ id }) => id === section);
  const definition = homeSections[index]!;
  return (
    <header className="home-section-heading">
      <p className="home-section-number" aria-hidden="true">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <span className="section-number-rule" />
        <span>{String(homeSections.length).padStart(2, '0')}</span>
      </p>
      <h2 data-motion-item="heading" id={`${section}-title`} className="home-section-title">
        {definition.label}
      </h2>
    </header>
  );
}

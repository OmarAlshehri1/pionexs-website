import { SculptureSlot } from './SculptureSlot';
import { PracticeIndex } from './PracticeIndex';
import { SectionHeading } from './SectionHeading';

export function PracticeAreas() {
  return (
    <section
      data-motion-section
      id="practice"
      className="homepage-section practice-areas"
      aria-labelledby="practice-title"
      tabIndex={-1}
    >
      <SculptureSlot chapter="practice" />
      <div className="chapter-copy chapter-copy-left">
        <SectionHeading section="practice" />
        <PracticeIndex />
      </div>
    </section>
  );
}

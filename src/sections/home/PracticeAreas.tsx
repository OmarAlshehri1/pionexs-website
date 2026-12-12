import { SculptureSlot } from './SculptureSlot';
import { practiceAreas } from '@/content/ar/home';
import { navigationHref } from '@/config/routes';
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
        <ol className="practice-ledger">
          {practiceAreas.value.map((area, index) => (
            <li key={area.id}>
              <details className="practice-disclosure" open={index === 0} name="practice-explorer">
                <summary>
                  <span className="practice-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 id={`practice-${area.id}-title`}>{area.title}</h3>
                  <span className="practice-toggle" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="practice-description">
                  <span className="practice-position" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')} / 06
                  </span>
                  <p id={`practice-${area.id}-description`}>{area.description}</p>
                  <a
                    className="practice-entry"
                    href={`${navigationHref('services')}#${area.id}`}
                    aria-labelledby={`practice-${area.id}-title`}
                    aria-describedby={`practice-${area.id}-description`}
                  >
                    <span>المزيد</span>
                    <span aria-hidden="true">↖</span>
                  </a>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

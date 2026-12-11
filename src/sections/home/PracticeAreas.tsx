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
      <SectionHeading section="practice" />
      <ol className="practice-ledger">
        {practiceAreas.value.map((area, index) => (
          <li key={area.id}>
            <a
              className="practice-entry"
              href={`${navigationHref('services')}#${area.id}`}
              aria-labelledby={`practice-${area.id}-title`}
              aria-describedby={`practice-${area.id}-description`}
            >
              <span className="practice-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 id={`practice-${area.id}-title`}>{area.title}</h3>
              <p id={`practice-${area.id}-description`}>{area.description}</p>
              <span className="practice-arrow" aria-hidden="true">
                ↖
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

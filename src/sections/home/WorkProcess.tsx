import { arabicIntroduction } from '@/content/ar/home';
import { SectionHeading } from './SectionHeading';

export function WorkProcess() {
  return (
    <section
      data-motion-section
      id="process"
      className="homepage-section work-process"
      aria-labelledby="process-title"
      tabIndex={-1}
    >
      <SectionHeading section="process" />
      <ol className="process-stages">
        {arabicIntroduction.value.process.map((step, index) => (
          <li key={step.title}>
            <span className="process-stage-progress" aria-hidden="true" />
            <span className="process-number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

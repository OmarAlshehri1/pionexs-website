import { requestLocale } from '@/lib/i18n/request-locale';
import { localizedContent } from '@/content/localized';
import { SculptureSlot } from './SculptureSlot';
import { SectionHeading } from './SectionHeading';

export async function WorkProcess() {
  const locale = await requestLocale();
  const content = localizedContent(locale);
  return (
    <section
      data-motion-section
      id="process"
      className="homepage-section work-process"
      aria-labelledby="process-title"
      tabIndex={-1}
    >
      <SculptureSlot chapter="process" />
      <div className="chapter-copy chapter-copy-right">
        <SectionHeading section="process" />
        <ol className="process-stages">
          {content.home.process.map((step, index) => (
            <li key={step.title}>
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
      </div>
    </section>
  );
}

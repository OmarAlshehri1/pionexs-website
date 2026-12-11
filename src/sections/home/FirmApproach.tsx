import { SculptureSlot } from './SculptureSlot';
import { arabicIntroduction, publishedStatistics } from '@/content/ar/home';
import { company } from '@/content/company';
import { SectionHeading } from './SectionHeading';

export function FirmApproach() {
  const paragraphs = arabicIntroduction.value.whyChoose.split(/(?<=\.)\s+/);
  return (
    <section
      data-motion-section
      id="approach"
      className="homepage-section firm-approach"
      aria-labelledby="approach-title"
      tabIndex={-1}
    >
      <SculptureSlot chapter="approach" />
      <div className="chapter-copy chapter-copy-right">
        <div className="approach-editorial">
          <SectionHeading section="approach" />
          <div className="approach-copy">
            {paragraphs.map((paragraph) => (
              <p data-motion-item="copy" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <a className="editorial-link" href={company.contacts.phone.href}>
              <span>تواصل معنا</span>
              <span aria-hidden="true">↖</span>
            </a>
          </div>
        </div>
        <dl className="published-statistics" aria-label="خبرة رواد القانون والصحة">
          {publishedStatistics.value.map(({ label, value }) => {
            const [number, unit] = value.split(' ');
            return (
              <div className="statistic" key={label}>
                <dt>{label}</dt>
                <dd data-motion-item="figure">
                  <bdi>{number}</bdi>
                  {unit && <span className="statistic-unit"> {unit}</span>}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

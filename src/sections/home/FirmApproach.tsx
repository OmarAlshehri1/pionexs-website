import { requestLocale } from '@/lib/i18n/request-locale';
import { labels } from '@/content/ui';
import { localizedContent } from '@/content/localized';
import { SculptureSlot } from './SculptureSlot';
import { company } from '@/content/company';
import { SectionHeading } from './SectionHeading';

export async function FirmApproach() {
  const locale = await requestLocale();
  const t = labels(locale);
  const content = localizedContent(locale);
  const paragraphs = content.home.whyChoose.split(/(?<=\.)\s+/);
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
        <SectionHeading section="approach" />
        <dl className="published-statistics" aria-label={t.experience}>
          {content.statistics.map(({ label, value }) => {
            const [number, unit] = value.split(' ');
            return (
              <div className="statistic" key={label}>
                <dt>{label}</dt>
                <dd data-motion-item="figure">
                  <bdi dir="ltr" className="statistic-number">
                    {number}
                  </bdi>
                  {unit && <span className="statistic-unit"> {unit}</span>}
                </dd>
              </div>
            );
          })}
        </dl>
        <div className="approach-copy">
          {paragraphs.map((paragraph) => (
            <p data-motion-item="copy" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <a className="editorial-link" href={company.contacts.phone.href}>
            <span>{t.contact}</span>
            <span aria-hidden="true">↖</span>
          </a>
        </div>
      </div>
    </section>
  );
}

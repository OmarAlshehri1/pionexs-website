import { requestLocale } from '@/lib/i18n/request-locale';
import { labels } from '@/content/ui';
import { localizedContent } from '@/content/localized';
import { SculptureSlot } from './SculptureSlot';
import { navigationHref } from '@/config/routes';
import { SectionHeading } from './SectionHeading';

export async function CompanyIntroduction() {
  const locale = await requestLocale();
  const t = labels(locale);
  const content = localizedContent(locale);
  const paragraphs = content.home.about.split(/(?<=\.)\s+/);
  return (
    <section
      data-motion-section
      id="about"
      className="homepage-section company-introduction"
      aria-labelledby="about-title"
      tabIndex={-1}
    >
      <SculptureSlot chapter="about" />
      <div className="chapter-copy chapter-copy-left">
        <SectionHeading section="about" />
        <div className="company-editorial">
          <div className="company-values-composition">
            <p>{t.values}</p>
            <ul className="company-values" aria-label={t.values}>
              {content.home.values.map((value) => (
                <li data-motion-item="value" key={value}>
                  {value}
                </li>
              ))}
            </ul>
          </div>
          <div className="company-copy">
            {paragraphs.map((paragraph) => (
              <p data-motion-item="copy" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <a href={navigationHref('about', locale)} className="editorial-link">
              <span>{t.discover}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

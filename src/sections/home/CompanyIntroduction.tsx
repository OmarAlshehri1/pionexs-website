import { SculptureSlot } from './SculptureSlot';
import { arabicIntroduction } from '@/content/ar/home';
import { navigationHref } from '@/config/routes';
import { SectionHeading } from './SectionHeading';

export function CompanyIntroduction() {
  const paragraphs = arabicIntroduction.value.about.split(/(?<=\.)\s+/);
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
          <div className="company-copy">
            {paragraphs.map((paragraph) => (
              <p data-motion-item="copy" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <a href={navigationHref('about')} className="editorial-link">
              <span>تعرف علينا</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="company-values-composition">
            <p>قيمنا</p>
            <ul className="company-values" aria-label="قيمنا">
              {arabicIntroduction.value.values.map((value) => (
                <li data-motion-item="value" key={value}>
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

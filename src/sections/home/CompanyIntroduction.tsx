import { arabicIntroduction } from '@/content/ar/home';
import { navigationHref } from '@/config/routes';
import { SectionHeading } from './SectionHeading';

export function CompanyIntroduction() {
  const paragraphs = arabicIntroduction.value.about.split(/(?<=\.)\s+/);
  return (
    <section
      id="about"
      className="homepage-section company-introduction"
      aria-labelledby="about-title"
      tabIndex={-1}
    >
      <SectionHeading section="about" />
      <div className="company-editorial">
        <div className="company-copy">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <a href={navigationHref('about')} className="editorial-link">
            <span>تعرف علينا</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <ul className="company-values" aria-label="قيمنا">
          {arabicIntroduction.value.values.map((value) => (
            <li key={value}>{value}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

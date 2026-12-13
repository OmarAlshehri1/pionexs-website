import { requestLocale } from '@/lib/i18n/request-locale';
import { labels } from '@/content/ui';
import { localizedContent } from '@/content/localized';
import { BrandPresentation } from '@/features/brand-presentation/BrandPresentation';
import { PracticeIndex } from '@/sections/home/PracticeIndex';
import { PageShell } from './PageShell';
export async function ServicesPage() {
  const locale = await requestLocale();
  const t = labels(locale);
  const content = localizedContent(locale);
  return (
    <PageShell page="services">
      <header id="page-top" className="services-masthead" tabIndex={-1}>
        <span className="page-edition" aria-hidden="true">
          03 / 06
        </span>
        <h1>{t.services}</h1>
        <p>{content.secondary.servicesLead}</p>
      </header>
      <div className="services-atlas">
        <div className="services-sculpture">
          <BrandPresentation profile="services" />
        </div>
        <PracticeIndex destination="" namespace="services" />
      </div>
      {content.serviceAreas.map((area, index) => (
        <section
          key={area.id}
          id={area.id}
          className="page-section service-chapter"
          aria-labelledby={`${area.id}-title`}
          tabIndex={-1}
          data-motion-section
        >
          <div className="service-chapter-title">
            <span className="chapter-index" aria-hidden="true">
              0{index + 1}
            </span>
            <h2 id={`${area.id}-title`} data-motion-item="heading">
              {area.servicesTitle}
            </h2>
            <p>{area.description}</p>
          </div>
          <ul className="service-items">
            {area.services.map((item, i) => (
              <li key={item}>
                <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </PageShell>
  );
}

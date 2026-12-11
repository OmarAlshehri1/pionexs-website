import { PageShell, PageOpening } from './PageShell';
import { secondary, servicePageAreas } from '@/content/ar/pages';
export function ServicesPage() {
  return (
    <PageShell page="services">
      <PageOpening number="03" title="خدماتنا" lead={secondary.servicesLead} />
      {servicePageAreas.map((area, index) => (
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

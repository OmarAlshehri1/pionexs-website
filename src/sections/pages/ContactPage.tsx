import { BrandPresentation } from '@/features/brand-presentation/BrandPresentation';
import { PageShell } from './PageShell';
import { company } from '@/content/company';
import { ExternalLink } from '@/components/ui/ExternalLink';
export function ContactPage() {
  return (
    <PageShell page="contact">
      <header id="page-top" className="contact-masthead" tabIndex={-1}>
        <span className="page-edition" aria-hidden="true">
          04 / 06
        </span>
        <h1>تواصل معنا</h1>
      </header>
      <div className="contact-arrival">
        <div className="contact-sculpture">
          <BrandPresentation profile="contact" />
        </div>
        <section
          id="channels"
          className="page-section contact-directory"
          aria-labelledby="channels-title"
          tabIndex={-1}
          data-motion-section
        >
          <h2 id="channels-title" data-motion-item="heading">
            قنوات التواصل
          </h2>
          <a className="directory-phone" href={company.contacts.phone.href}>
            <bdi>
              {company.contacts.phone.display.slice(0, 4)}
              <wbr />
              {company.contacts.phone.display.slice(4)}
            </bdi>
            <span aria-hidden="true">↖</span>
          </a>
          <a className="directory-email" href={company.contacts.email.href}>
            <bdi>{company.contacts.email.address}</bdi>
            <span aria-hidden="true">↖</span>
          </a>
          <nav className="directory-social" aria-label="حسابات التواصل الاجتماعي">
            <ExternalLink href={company.contacts.social.x}>
              <span lang="en">X</span>
            </ExternalLink>
            <ExternalLink href={company.contacts.social.tiktok}>
              <span lang="en">TikTok</span>
            </ExternalLink>
          </nav>
        </section>
      </div>
      <section
        id="office"
        className="page-section office-section"
        tabIndex={-1}
        aria-labelledby="office-title"
        data-motion-section
      >
        <div>
          <p className="office-city">{company.contacts.office.city}</p>
          <h2 id="office-title" data-motion-item="heading">
            موقعنا
          </h2>
        </div>
        <address>
          {company.contacts.office.description}
          <ExternalLink href={company.contacts.office.map}>
            الموقع على الخريطة <span aria-hidden="true">↗</span>
          </ExternalLink>
        </address>
      </section>
    </PageShell>
  );
}

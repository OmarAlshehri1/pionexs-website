import { company } from '@/content/company';
import { navigationHref, routes } from '@/config/routes';

/** A compact real endpoint for the opening, not the unbuilt full homepage/contact form. */
export function OpeningContact() {
  return (
    <footer id="contact" className="opening-contact" aria-labelledby="contact-title">
      <div className="contact-heading">
        <p>{company.displayName.ar}</p>
        <h2 id="contact-title">تواصل معنا</h2>
      </div>
      <a className="contact-number" href={company.contacts.phone.href}>
        <bdi>{company.contacts.phone.display}</bdi>
        <span aria-hidden="true">↗</span>
      </a>
      <div className="opening-colophon">
        <p>©2025 {company.displayName.ar}</p>
        <div>
          <a href={navigationHref('terms')}>{routes.terms.label}</a>
          <a href={navigationHref('privacy')}>{routes.privacy.label}</a>
        </div>
      </div>
    </footer>
  );
}

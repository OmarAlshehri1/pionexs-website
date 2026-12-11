import { company } from '@/content/company';
import { homeFooter, practiceAreas } from '@/content/ar/home';
import { globalNavigation, navigationHref, routes } from '@/config/routes';
import { ExternalLink } from '@/components/ui/ExternalLink';

export function SiteFooter({ startId = 'introduction' }: { startId?: string }) {
  const footer = homeFooter.value;
  return (
    <footer data-motion-section className="site-footer">
      <div className="footer-identity" data-motion-item="copy">
        <a className="footer-brand" href={`#${startId}`} aria-label={company.displayName.ar}>
          <span className="header-wordmark" aria-hidden="true" />
        </a>
        <a className="editorial-link footer-return" href={`#${startId}`}>
          <span>العودة إلى البداية</span>
          <span aria-hidden="true">↑</span>
        </a>
      </div>
      <div className="footer-columns">
        <nav aria-labelledby="footer-pages-title">
          <h2 id="footer-pages-title">{footer.pagesHeading}</h2>
          <ul>
            {globalNavigation.map((id) => (
              <li key={id}>
                <a href={navigationHref(id)}>{routes[id].label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-practices-title">
          <h2 id="footer-practices-title">{footer.practicesHeading}</h2>
          <ul>
            {footer.practiceIds.map((id) => {
              const area = practiceAreas.value.find((area) => area.id === id)!;
              return (
                <li key={id}>
                  <a href={`${navigationHref('services')}#${id}`}>{area.title}</a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="footer-contact">
          <h2>{footer.contactHeading}</h2>
          <address>
            <a href={company.contacts.phone.href}>
              <bdi>{company.contacts.phone.display}</bdi>
            </a>
            <a href={company.contacts.email.href}>
              <bdi>{company.contacts.email.address}</bdi>
            </a>
            <ExternalLink href={company.contacts.office.map}>
              {company.contacts.office.city} — {company.contacts.office.description}
            </ExternalLink>
          </address>
          <nav className="footer-social" aria-label="حسابات التواصل الاجتماعي">
            <ExternalLink href={company.contacts.social.x}>
              <span lang="en">X</span>
            </ExternalLink>
            <ExternalLink href={company.contacts.social.tiktok}>
              <span lang="en">TikTok</span>
            </ExternalLink>
          </nav>
        </div>
      </div>
      <div className="opening-colophon footer-colophon">
        <p>{footer.copyright}</p>
        <nav aria-label="الروابط القانونية">
          <a href={navigationHref('terms')}>{routes.terms.label}</a>
          <a href={navigationHref('privacy')}>{routes.privacy.label}</a>
        </nav>
        <p className="footer-credit">
          {company.footerCredit.label.ar}{' '}
          <ExternalLink href={company.footerCredit.href} newTab>
            <span lang="en">{company.footerCredit.name}</span>
          </ExternalLink>
        </p>
      </div>
    </footer>
  );
}

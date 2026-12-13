import { requestLocale } from '@/lib/i18n/request-locale';
import { labels } from '@/content/ui';
import { localizedContent } from '@/content/localized';
import { FloatingReturn } from './FloatingReturn';
import { SceneMotionControl } from '@/features/brand-3d/SceneMotionControl';
import { company } from '@/content/company';
import { globalNavigation, navigationHref } from '@/config/routes';
import { ExternalLink } from '@/components/ui/ExternalLink';

export async function SiteFooter({ startId = 'introduction' }: { startId?: string }) {
  const locale = await requestLocale();
  const t = labels(locale);
  const { footer, areas } = localizedContent(locale);
  return (
    <footer data-motion-section className="site-footer">
      <FloatingReturn startId={startId} locale={locale} />
      <div className="footer-columns">
        <nav aria-labelledby="footer-pages-title">
          <h2 id="footer-pages-title">{t.pages}</h2>
          <ul>
            {globalNavigation.map((id) => (
              <li key={id}>
                <a href={navigationHref(id, locale)}>{t[id]}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-practices-title">
          <h2 id="footer-practices-title">{t.fields}</h2>
          <ul>
            {footer.practiceIds.map((id) => {
              const area = areas.find((area) => area.id === id)!;
              return (
                <li key={id}>
                  <a href={`${navigationHref('services', locale)}#${id}`}>{area.title}</a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="footer-contact">
          <h2>{t.contact}</h2>
          <address>
            <a href={company.contacts.phone.href}>
              <bdi>{company.contacts.phone.display}</bdi>
            </a>
            <a href={company.contacts.email.href}>
              <bdi>{company.contacts.email.address}</bdi>
            </a>
            <ExternalLink href={company.contacts.office.map}>
              {t.city} — {t.office}
            </ExternalLink>
          </address>
          <nav className="footer-social" aria-label={t.social}>
            <ExternalLink href={company.contacts.social.x}>
              <span lang="en">X</span>
            </ExternalLink>
            <ExternalLink href={company.contacts.social.tiktok}>
              <span lang="en">TikTok</span>
            </ExternalLink>
          </nav>
        </div>
      </div>
      <SceneMotionControl locale={locale} />
      <div className="opening-colophon footer-colophon">
        <p>{footer.copyright}</p>
        <nav aria-label={t.legalLinks}>
          <a href={navigationHref('terms', locale)}>{t.terms}</a>
          <a href={navigationHref('privacy', locale)}>{t.privacy}</a>
        </nav>
        <p className="footer-credit">
          {company.footerCredit.label[locale]}{' '}
          <ExternalLink href={company.footerCredit.href} newTab>
            <span lang="en">{company.footerCredit.name}</span>
          </ExternalLink>
        </p>
      </div>
    </footer>
  );
}

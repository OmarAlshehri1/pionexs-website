import type { Locale } from '@/config/locales';
import { navigationHref, type RouteId } from '@/config/routes';
import { labels } from '@/content/ui';
/** Full document navigation refreshes the root lang/dir and its scoped font resources. */
export function LanguageSwitcher({ locale, page = 'home' }: { locale: Locale; page?: RouteId }) {
  const next = locale === 'ar' ? 'en' : 'ar';
  const destination = navigationHref(page, next);
  if (!destination) return null;
  return (
    <nav className="language-switch" aria-label={labels(locale).language}>
      <span aria-current="true" lang={locale}>
        {locale.toUpperCase()}
      </span>
      <span aria-hidden="true">/</span>
      {/* Locale changes intentionally refresh the document; internal page navigation uses Next Link. */}
      <a href={destination} lang={next} hrefLang={next} aria-label={labels(locale).switchLanguage}>
        {next.toUpperCase()}
      </a>
    </nav>
  );
}

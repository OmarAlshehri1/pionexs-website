import type { Locale } from '@/config/locales';
import { labels } from '@/content/ui';
export function SkipLink({ locale = 'ar' }: { locale?: Locale }) {
  return (
    <a className="skip-link" href="#main-content">
      {labels(locale).skip}
    </a>
  );
}

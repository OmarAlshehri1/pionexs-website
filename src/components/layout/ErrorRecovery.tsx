'use client';
/* Recovery must work when the router/root layout failed: use full document navigation. */

import type { Locale } from '@/config/locales';
import { labels } from '@/content/ui';
import { routes } from '@/config/routes';

/** Generic localized recovery never renders exception messages, stack traces or client data. */
export function ErrorRecovery({ retry, locale = 'ar' }: { retry: () => void; locale?: Locale }) {
  return (
    <main id="main-content" className="error-recovery" tabIndex={-1}>
      <h1>{labels(locale).error}</h1>
      <p>{labels(locale).errorText}</p>
      <div className="error-actions">
        <button type="button" onClick={retry}>
          {labels(locale).retry}
        </button>
        <a href={routes.home[locale]}>{labels(locale).home}</a>
        <a href={routes.contact[locale]}>{labels(locale).contact}</a>
      </div>
    </main>
  );
}

'use client';
/* Recovery must work when the router/root layout failed: use full document navigation. */
/* eslint-disable @next/next/no-html-link-for-pages */

/** Generic Arabic recovery never renders exception messages, stack traces or client data. */
export function ErrorRecovery({ retry }: { retry: () => void }) {
  return (
    <main id="main-content" className="error-recovery" tabIndex={-1}>
      <h1>تعذّر عرض الصفحة</h1>
      <p>يرجى المحاولة مرة أخرى أو العودة إلى الصفحة الرئيسية.</p>
      <div className="error-actions">
        <button type="button" onClick={retry}>
          المحاولة مرة أخرى
        </button>
        <a href="/">الصفحة الرئيسية</a>
        <a href="/contact/">تواصل معنا</a>
      </div>
    </main>
  );
}

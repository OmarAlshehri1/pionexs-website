import '@/styles/pages.css';
import Link from 'next/link';
import { GlobalHeader } from '@/components/layout/GlobalHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
export default function NotFound() {
  return (
    <div className="home-opening secondary-page page-not-found">
      <GlobalHeader current={null} />
      <main id="main-content" tabIndex={-1}>
        <section id="page-top" className="page-opening">
          <p className="chapter-index" aria-hidden="true">
            404
          </p>
          <h1>الصفحة غير موجودة</h1>
          <p>يمكنك العودة إلى الصفحة الرئيسية أو تصفح خدماتنا.</p>
          <nav className="directory-social" aria-label="استعادة التصفح">
            <Link href="/">الصفحة الرئيسية</Link>
            <Link href="/services/">خدماتنا</Link>
          </nav>
        </section>
      </main>
      <SiteFooter startId="page-top" />
    </div>
  );
}

import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="container foundation-section">
      <h1 className="type-heading">الصفحة غير متاحة</h1>
      <p>يمكنك العودة إلى معاينة الأسس البصرية.</p>
      <Link className="text-link" href="/">
        العودة إلى المعاينة
      </Link>
    </main>
  );
}

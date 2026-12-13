import { EnglishReviewPage, authorizeEnglishPage } from '@/sections/pages/EnglishReviewPage';
import { pageMetadata } from '@/lib/seo/metadata';
export function generateMetadata() {
  authorizeEnglishPage('contact');
  return pageMetadata('contact', 'en');
}
export default function Page() {
  return <EnglishReviewPage page="contact" />;
}

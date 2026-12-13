import { EnglishReviewPage, authorizeEnglishPage } from '@/sections/pages/EnglishReviewPage';
import { pageMetadata } from '@/lib/seo/metadata';
export function generateMetadata() {
  authorizeEnglishPage('terms');
  return pageMetadata('terms', 'en');
}
export default function Page() {
  return <EnglishReviewPage page="terms" />;
}

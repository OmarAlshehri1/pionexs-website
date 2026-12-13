import { EnglishReviewPage, authorizeEnglishPage } from '@/sections/pages/EnglishReviewPage';
import { pageMetadata } from '@/lib/seo/metadata';
export function generateMetadata() {
  authorizeEnglishPage('privacy');
  return pageMetadata('privacy', 'en');
}
export default function Page() {
  return <EnglishReviewPage page="privacy" />;
}

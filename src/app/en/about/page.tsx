import { EnglishReviewPage, authorizeEnglishPage } from '@/sections/pages/EnglishReviewPage';
import { pageMetadata } from '@/lib/seo/metadata';
export function generateMetadata() {
  authorizeEnglishPage('about');
  return pageMetadata('about', 'en');
}
export default function Page() {
  return <EnglishReviewPage page="about" />;
}

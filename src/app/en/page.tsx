import { EnglishReviewPage, authorizeEnglishPage } from '@/sections/pages/EnglishReviewPage';
import { pageMetadata } from '@/lib/seo/metadata';
export function generateMetadata() {
  authorizeEnglishPage('home');
  return pageMetadata('home', 'en');
}
export default function Page() {
  return <EnglishReviewPage page="home" />;
}

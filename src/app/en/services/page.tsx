import { EnglishReviewPage, authorizeEnglishPage } from '@/sections/pages/EnglishReviewPage';
import { pageMetadata } from '@/lib/seo/metadata';
export function generateMetadata() {
  authorizeEnglishPage('services');
  return pageMetadata('services', 'en');
}
export default function Page() {
  return <EnglishReviewPage page="services" />;
}

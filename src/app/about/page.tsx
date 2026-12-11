import { AboutPage } from '@/sections/pages/AboutPage';
import { pageMetadata } from '@/lib/seo/metadata';
export const generateMetadata = () => pageMetadata('about');
export default function Page() {
  return <AboutPage />;
}

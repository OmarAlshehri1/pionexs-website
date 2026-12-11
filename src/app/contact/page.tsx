import { ContactPage } from '@/sections/pages/ContactPage';
import { pageMetadata } from '@/lib/seo/metadata';
export const generateMetadata = () => pageMetadata('contact');
export default function Page() {
  return <ContactPage />;
}

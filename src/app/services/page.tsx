import { ServicesPage } from '@/sections/pages/ServicesPage';
import { pageMetadata } from '@/lib/seo/metadata';
export const generateMetadata = () => pageMetadata('services');
export default function Page() {
  return <ServicesPage />;
}

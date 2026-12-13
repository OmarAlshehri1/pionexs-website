import { PageStructuredData } from '@/components/seo/PageStructuredData';
import { HomeExperience } from '@/sections/home/HomeExperience';
import { homeMetadata } from '@/lib/seo/metadata';

export const generateMetadata = () => homeMetadata('ar');
export default function HomePage() {
  return (
    <>
      <PageStructuredData page="home" />
      <HomeExperience />
    </>
  );
}

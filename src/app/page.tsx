import { HomeExperience } from '@/sections/home/HomeExperience';
import { homeMetadata } from '@/lib/seo/metadata';

export const generateMetadata = homeMetadata;
export default function HomePage() {
  return <HomeExperience />;
}

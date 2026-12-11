import { GlobalHeader } from '@/components/layout/GlobalHeader';
import { OpeningContact } from '@/components/layout/OpeningContact';
import { SectionNavigation } from '@/components/navigation/SectionNavigation';
import { openingSections } from '@/content/ar/opening';
import { HeroOpening } from '@/sections/home/HeroOpening';
import { homeMetadata } from '@/lib/seo/metadata';

export const generateMetadata = homeMetadata;

export default function HomePage() {
  return (
    <div className="home-opening">
      <GlobalHeader />
      <SectionNavigation sections={openingSections} />
      <main id="main-content" tabIndex={-1}>
        <HeroOpening />
      </main>
      <OpeningContact />
    </div>
  );
}

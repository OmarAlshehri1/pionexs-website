import { GlobalHeader } from '@/components/layout/GlobalHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { CompanyIntroduction } from '@/sections/home/CompanyIntroduction';
import { FirmApproach } from '@/sections/home/FirmApproach';
import { PracticeAreas } from '@/sections/home/PracticeAreas';
import { WorkProcess } from '@/sections/home/WorkProcess';
import { ContactClosing } from '@/sections/home/ContactClosing';
import { SectionNavigation } from '@/components/navigation/SectionNavigation';
import { homeSections } from '@/content/ar/home';
import { HeroOpening } from '@/sections/home/HeroOpening';
import { homeMetadata } from '@/lib/seo/metadata';

export const generateMetadata = homeMetadata;

export default function HomePage() {
  return (
    <div className="home-opening">
      <GlobalHeader />
      <SectionNavigation sections={homeSections} />
      <main id="main-content" tabIndex={-1}>
        <HeroOpening />
        <CompanyIntroduction />
        <FirmApproach />
        <PracticeAreas />
        <WorkProcess />
        <ContactClosing />
      </main>
      <SiteFooter />
    </div>
  );
}

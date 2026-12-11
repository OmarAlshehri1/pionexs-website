import { HomeMotion } from '@/motion/HomeMotion';
import type { ChoreographyConcept } from '@/motion/system';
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

export function HomeExperience({ concept }: { concept?: ChoreographyConcept }) {
  return (
    <div className="home-opening">
      <HomeMotion {...(concept ? { concept } : {})} />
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

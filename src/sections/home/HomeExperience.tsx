import { HomeMotion } from '@/motion/HomeMotion';
import type { ChoreographyConcept } from '@/motion/system';
import { GlobalHeader } from '@/components/layout/GlobalHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { CompanyIntroduction } from '@/sections/home/CompanyIntroduction';
import { FirmApproach } from '@/sections/home/FirmApproach';
import { PracticeAreas } from '@/sections/home/PracticeAreas';
import { WorkProcess } from '@/sections/home/WorkProcess';
import { ContactClosing } from '@/sections/home/ContactClosing';
import { BrandPresentation } from '@/features/brand-presentation/BrandPresentation';
import { SculptureJourney } from '@/features/brand-3d/SculptureJourney';
import '@/styles/journey.css';
import { HeroOpening } from '@/sections/home/HeroOpening';

export function HomeExperience({ concept }: { concept?: ChoreographyConcept }) {
  return (
    <div className="home-opening home-journey">
      <HomeMotion {...(concept ? { concept } : {})} />
      <GlobalHeader />
      <div className="journey-layer">
        <BrandPresentation />
      </div>
      <SculptureJourney />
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

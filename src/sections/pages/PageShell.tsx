import { BrandPresentation } from '@/features/brand-presentation/BrandPresentation';
import '@/styles/pages.css';
import '@/styles/refinement.css';
import { headers } from 'next/headers';
import { pageStructuredData, serializeStructuredData } from '@/lib/seo/structured-data';
import type { ReactNode } from 'react';
import { GlobalHeader } from '@/components/layout/GlobalHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { HomeMotion } from '@/motion/HomeMotion';
import { pageSections } from '@/content/ar/pages';

export type SecondaryPageId = keyof typeof pageSections;
export async function PageShell({
  page,
  children,
}: {
  page: SecondaryPageId;
  children: ReactNode;
}) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  return (
    <div className={`home-opening secondary-page page-${page}`} key={page}>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{ __html: serializeStructuredData(pageStructuredData(page)) }}
      />
      <HomeMotion key={`motion:${page}`} />
      <GlobalHeader current={page} />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter startId="page-top" />
    </div>
  );
}
export function PageOpening({
  title,
  lead,
  number,
  profile,
}: {
  title: string;
  lead?: string;
  number: string;
  profile: 'about' | 'services' | 'contact' | 'legal';
}) {
  return (
    <header id="page-top" className="page-opening" tabIndex={-1}>
      <div className="page-sculpture">
        <BrandPresentation profile={profile} />
      </div>
      <div className="page-opening-copy">
        <span className="page-edition" aria-hidden="true">
          {number} / 06
        </span>
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
      </div>
    </header>
  );
}

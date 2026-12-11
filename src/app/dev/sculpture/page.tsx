import { notFound } from 'next/navigation';
import { BrandEnhancement } from '@/features/brand-3d/BrandEnhancement';
import { BrandSymbol } from '@/components/brand/BrandSymbol';
import type { SceneReview } from '@/features/brand-3d/art-direction';
import '@/styles/opening.css';

export default async function SculptureReview({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  if (process.env.NODE_ENV !== 'development') notFound();
  const query = await searchParams;
  const pass = query.pass;
  const choices: { title: string; review: SceneReview }[] =
    pass === 'fidelity'
      ? [
          {
            title: 'Exact front silhouette',
            review: { silhouette: true, front: true, orthographic: true, bevel: 0 },
          },
          { title: 'Beveled front', review: { silhouette: true, front: true, orthographic: true } },
          { title: 'Selected sculpture', review: {} },
        ]
      : pass === 'geometry'
        ? [
            { title: 'Front / no bevel', review: { front: true, orthographic: true, bevel: 0 } },
            { title: '14 / 0.22', review: {} },
            { title: '22 / 0.5', review: { depth: 22, bevel: 0.5 } },
          ]
        : pass === 'lighting'
          ? ['soft', 'gallery', 'raking'].map((lighting) => ({
              title: lighting,
              review: { lighting: lighting as 'soft' | 'gallery' | 'raking' },
            }))
          : pass === 'camera'
            ? [
                { title: 'Orthographic', review: { orthographic: true } },
                { title: 'Perspective', review: {} },
                { title: 'Frontal', review: { front: true } },
              ]
            : ['champagne', 'satin', 'ceramic'].map((material) => ({
                title: material,
                review: { material: material as 'champagne' | 'satin' | 'ceramic' },
              }));
  return (
    <main id="main-content" className="sculpture-review" dir="ltr" lang="en">
      <h1>Local sculpture review — {typeof pass === 'string' ? pass : 'materials'}</h1>
      <div className="sculpture-review-grid">
        {choices.map(({ title, review }) => (
          <section key={title}>
            <h2>{title}</h2>
            <div className="brand-presentation" data-scene="static">
              <div className="sculpture-stage">
                <BrandSymbol />
              </div>
              <BrandEnhancement review={review} />
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

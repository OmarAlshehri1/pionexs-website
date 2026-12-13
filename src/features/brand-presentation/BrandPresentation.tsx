import type { SceneProfile } from '@/features/brand-3d/profiles';
import type { SceneReview } from '@/features/brand-3d/art-direction';
import { BrandEnhancement } from '@/features/brand-3d/BrandEnhancement';
import { BrandSymbol } from '@/components/brand/BrandSymbol';

/** The original visual fallback remains server-rendered. Localized accessible identity
 * is provided by the header; the sculpture and its fallback are decorative. */
export function BrandPresentation({
  review,
  profile = 'home',
}: {
  review?: SceneReview;
  profile?: SceneProfile;
}) {
  return (
    <div
      className="brand-presentation"
      aria-hidden="true"
      data-scene-profile={profile}
      data-brand-presentation="enhanced"
      data-scene="static"
    >
      <div className="sculpture-stage">
        <BrandSymbol />
      </div>
      <BrandEnhancement key={profile} {...(review ? { review } : {})} />
    </div>
  );
}

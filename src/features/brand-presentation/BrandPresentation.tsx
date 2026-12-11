import { BrandEnhancement } from '@/features/brand-3d/BrandEnhancement';
import { BrandSymbol } from '@/components/brand/BrandSymbol';

/** Essential original symbol remains server-rendered underneath an optional lazy canvas. */
export function BrandPresentation() {
  return (
    <div className="brand-presentation" data-brand-presentation="enhanced" data-scene="static">
      <div className="sculpture-stage">
        <BrandSymbol />
      </div>
      <BrandEnhancement />
    </div>
  );
}

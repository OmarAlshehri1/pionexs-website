import { BrandSymbol } from '@/components/brand/BrandSymbol';

/** Server-rendered, dimensionally stable fallback; Phase 04 may add an isolated client canvas here. */
export function BrandPresentation() {
  return (
    <div className="brand-presentation" data-brand-presentation="static">
      <div className="sculpture-stage">
        <BrandSymbol />
      </div>
      <span className="sculpture-ground" aria-hidden="true" />
    </div>
  );
}

import { BrandSymbol } from '@/components/brand/BrandSymbol';

/** Layout owns a real, measurable region; the optional scene never owns text space. */
export function SculptureSlot({ chapter }: { chapter: string }) {
  return (
    <div className="sculpture-slot" data-sculpture-slot={chapter} aria-hidden="true">
      <div className="slot-plinth" />
      <BrandSymbol />
    </div>
  );
}

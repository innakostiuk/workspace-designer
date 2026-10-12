import Image from 'next/image';

import type { Item } from '@/data/products';
import { cn } from '@/lib/cn';
import { formatPrice } from '@/lib/pricing';

type Props = {
  item: Item;
  selected: boolean;
  onSelect: () => void;
};

export function ItemCard({ item, selected, onSelect }: Props) {
  const { x, y, zoom } = item.thumb ?? { x: 50, y: 50, zoom: 1 };

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        `group flex flex-col gap-2 rounded-xl border-2 border-line bg-surface
        p-2 text-left shadow-sm transition`,
        'hover:border-muted/40 hover:shadow-md',
        `focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-accent`,
        selected && 'border-accent hover:border-accent',
      )}
    >
      <div className="relative aspect-square overflow-hidden rounded-lg bg-bg">
        {/* Crop the full-canvas layer: scaling around the focus point keeps
            it in place, then the translate moves it to the centre. */}
        <Image
          src={item.image}
          alt=""
          fill
          sizes="160px"
          className="object-cover"
          style={{
            transformOrigin: `${x}% ${y}%`,
            transform: `translate(${50 - x}%, ${50 - y}%) scale(${zoom})`,
          }}
        />
        {selected && (
          <span
            aria-hidden
            className="absolute top-1.5 right-1.5 grid size-5 place-items-center
              rounded-full bg-accent text-xs text-accent-ink"
          >
            ✓
          </span>
        )}
      </div>
      <div className="px-1 pb-1">
        <div className="text-sm font-medium">{item.name}</div>
        <div className="text-xs text-muted">{formatPrice(item.price)}/mo</div>
      </div>
    </button>
  );
}

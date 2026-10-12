import { cn } from '@/lib/cn';
import { formatPrice } from '@/lib/pricing';

type Props = {
  total: number;
  onRent: () => void;
  /** True when a desk or chair is missing (defaults should prevent it). */
  disabled?: boolean;
};

export function RentBar({ total, onRent, disabled = false }: Props) {
  return (
    <div className="border-t border-line bg-surface/95 backdrop-blur">
      <div
        className="mx-auto flex max-w-6xl items-center justify-between gap-4
          px-4 py-3 md:py-5"
      >
        <div>
          <p className="text-sm text-muted">Ready to Rent?</p>
          <p className="text-xl font-semibold" aria-live="polite">
            {formatPrice(total)}
            <span className="text-sm font-normal text-muted">/mo</span>
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <button
            type="button"
            onClick={onRent}
            disabled={disabled}
            aria-describedby={disabled ? 'rent-hint' : undefined}
            className={cn(
              `rounded-xl bg-accent px-5 py-3 font-semibold text-accent-ink
              shadow-sm transition hover:brightness-110 focus-visible:outline-2
              focus-visible:outline-offset-2 focus-visible:outline-accent
              active:brightness-95`,
              disabled && 'cursor-not-allowed opacity-50 hover:brightness-100',
            )}
          >
            Rent Your Setup
          </button>
          {disabled && (
            <p id="rent-hint" className="text-xs text-muted">
              Pick a desk and a chair to continue
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

type Props = {
  total: number;
  onRent: () => void;
};

export function RentBar({ total, onRent }: Props) {
  return (
    <div className="border-t border-line bg-surface/95 backdrop-blur">
      <div
        className="mx-auto flex max-w-6xl items-center justify-between gap-4
          px-4 py-3 md:py-5"
      >
        <div>
          <p className="text-sm text-muted">Ready to Rent?</p>
          <p className="text-xl font-semibold" aria-live="polite">
            ${total}
            <span className="text-sm font-normal text-muted">/mo</span>
          </p>
        </div>
        <button
          type="button"
          onClick={onRent}
          className="rounded-xl bg-accent px-5 py-3 font-semibold
            text-accent-ink shadow-sm transition hover:brightness-110
            focus-visible:outline-2 focus-visible:outline-offset-2
            focus-visible:outline-accent active:brightness-95"
        >
          Rent Your Setup
        </button>
      </div>
    </div>
  );
}

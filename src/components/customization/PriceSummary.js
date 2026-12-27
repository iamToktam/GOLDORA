import { formatPrice } from "@/lib/format";

export default function PriceSummary({ price, onReset, children }) {
  return (
    <aside className="mt-6 border border-line bg-cream/65 p-6 sm:p-7" aria-label="Design summary">
      <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-[0.62rem] uppercase tracking-[0.2em] text-champagne-dark">Estimated demo price</p>
          <p className="mt-2 text-xs text-muted-dark">Updates with your selections</p>
        </div>
        <p aria-live="polite" aria-atomic="true" className="shrink-0 font-serif text-4xl text-ink sm:text-5xl">
          {formatPrice(price)}
        </p>
      </div>
      <div className="mt-5">{children}</div>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 min-h-11 w-full border border-ink px-4 py-3 text-[0.65rem] uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
      >
        Reset design
      </button>
      <p className="mt-4 text-[0.62rem] leading-5 text-muted-dark">
        Frontend demo only. No checkout or order processing.
      </p>
    </aside>
  );
}

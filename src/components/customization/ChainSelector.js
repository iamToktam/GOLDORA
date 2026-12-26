import { formatPrice } from "@/lib/format";

export default function ChainSelector({ options, selected, onChange, legend = "Choose your chain" }) {
  return (
    <fieldset>
      <legend className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-champagne-dark">
        {legend}
      </legend>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const isSelected = selected.id === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onChange(option)}
              className={`border p-5 text-left transition-colors ${
                isSelected
                  ? "border-champagne bg-champagne/10"
                  : "border-line bg-transparent hover:border-champagne/60"
              }`}
            >
              <span className="flex items-start justify-between gap-3">
                <span className="font-serif text-2xl text-ink">{option.name}</span>
                <span className="shrink-0 pt-1 text-xs text-ink">{formatPrice(option.price)}</span>
              </span>
              <span className="mt-2 block text-xs leading-5 text-muted-dark">{option.description}</span>
              {isSelected ? (
                <span className="mt-3 block text-[0.58rem] uppercase tracking-[0.18em] text-champagne-dark">
                  Selected
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

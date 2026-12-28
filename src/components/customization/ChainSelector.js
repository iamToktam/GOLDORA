import { formatPrice } from "@/lib/format";

export default function ChainSelector({ options, selected, onChange, legend = "زنجیر خود را انتخاب کنید" }) {
  return (
    <fieldset>
      <legend className="text-[14px] font-medium text-champagne-dark">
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
              className={`border p-5 text-start ${
 isSelected
 ? "border-champagne bg-champagne/10"
 : "border-line bg-transparent hover:border-champagne/60"
 }`}
            >
              <span className="flex items-start justify-between gap-3">
                <span className="font-serif text-ink card-title">{option.name}</span>
                <span className="shrink-0 pt-1 text-[14px] text-ink">{formatPrice(option.price)}</span>
              </span>
              <span className="mt-2 block text-[14px] leading-5 text-muted-dark">{option.description}</span>
              {isSelected ? (
                <span className="mt-3 block text-[14px] text-champagne-dark">
                  انتخاب‌شده
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

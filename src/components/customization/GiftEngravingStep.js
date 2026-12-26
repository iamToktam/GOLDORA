import {
  engravingStyles,
  GIFT_ENGRAVING_FEE,
  GIFT_ENGRAVING_MAX,
} from "@/data/gift";
import { getEngravingError } from "@/lib/gift";
import { formatPrice } from "@/lib/format";

export default function GiftEngravingStep({ gift, dispatch }) {
  const error = getEngravingError(gift.engraving);

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="box-engraving" className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-champagne-dark">
            Name or short phrase
          </label>
          <span className="text-[0.58rem] uppercase tracking-[0.14em] text-muted-dark">Optional</span>
        </div>
        <input
          id="box-engraving"
          value={gift.engraving}
          onChange={(event) => dispatch({ type: "setEngraving", value: event.target.value })}
          maxLength={GIFT_ENGRAVING_MAX}
          autoComplete="off"
          placeholder="e.g. For Amara"
          aria-invalid={Boolean(error)}
          aria-describedby={`box-engraving-help${error ? " box-engraving-error" : ""}`}
          className="mt-5 min-h-11 w-full border border-line bg-transparent px-4 py-4 font-serif text-2xl text-ink placeholder:text-muted-dark focus:border-champagne"
        />
        <div className="mt-2 flex justify-between gap-4 text-xs">
          <span id="box-engraving-help" className="text-muted-dark">Up to {GIFT_ENGRAVING_MAX} characters</span>
          <span className={error ? "text-red-700" : "text-muted-dark"}>{gift.engraving.length}/{GIFT_ENGRAVING_MAX}</span>
        </div>
        {error ? (
          <p id="box-engraving-error" role="alert" className="mt-3 text-xs leading-5 text-red-700">{error}</p>
        ) : (
          <p className="mt-3 text-xs leading-5 text-muted-dark">Leave this blank if you would prefer an unmarked lid.</p>
        )}
      </div>

      <fieldset>
        <legend className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-champagne-dark">Engraving typography</legend>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {engravingStyles.map((font) => {
            const isSelected = gift.engravingFont.id === font.id;
            return (
              <button
                key={font.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => dispatch({ type: "selectEngravingFont", font })}
                className={`border p-4 text-left transition-colors ${isSelected ? "border-champagne bg-champagne/10" : "border-line hover:border-champagne/60"}`}
              >
                <span className="block font-serif text-3xl text-ink" style={{ fontFamily: font.family }}>Aa</span>
                <span className="mt-2 block text-xs text-ink">{font.name}</span>
                {isSelected ? <span className="mt-2 block text-[0.55rem] uppercase tracking-[0.14em] text-champagne-dark">Selected</span> : null}
              </button>
            );
          })}
        </div>
      </fieldset>
      <p className="text-xs leading-5 text-muted-dark">Engraving adds {formatPrice(GIFT_ENGRAVING_FEE)} to the demo total when text is entered. Your lid preview updates as you type.</p>
    </div>
  );
}

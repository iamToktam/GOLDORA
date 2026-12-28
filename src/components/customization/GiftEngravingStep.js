import {
  engravingStyles,
  GIFT_ENGRAVING_FEE,
  GIFT_ENGRAVING_MAX,
} from "@/data/gift";
import { getEngravingError } from "@/lib/gift";
import { formatNumber, formatPrice } from "@/lib/format";

export default function GiftEngravingStep({ gift, dispatch }) {
  const error = getEngravingError(gift.engraving);

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="box-engraving" className="text-[14px] font-medium text-champagne-dark">
            نام یا عبارت کوتاه
          </label>
          <span className="text-[14px] text-muted-dark">اختیاری</span>
        </div>
        <input
          id="box-engraving"
          value={gift.engraving}
          onChange={(event) => dispatch({ type: "setEngraving", value: event.target.value })}
          maxLength={GIFT_ENGRAVING_MAX}
          autoComplete="off"
          placeholder="مثلاً برای آمارا"
          aria-invalid={Boolean(error)}
          aria-describedby={`box-engraving-help${error ? " box-engraving-error" : ""}`}
          className="mt-5 min-h-12 w-full border border-line bg-ivory px-4 py-4 font-serif text-2xl text-ink placeholder:text-muted-dark focus:border-champagne"
        />
        <div className="mt-2 flex justify-between gap-4 text-[14px]">
          <span id="box-engraving-help" className="text-muted-dark">حداکثر {formatNumber(GIFT_ENGRAVING_MAX)} کاراکتر</span>
          <span className={error ? "text-error" : "text-muted-dark"}>{formatNumber(gift.engraving.length)}/{formatNumber(GIFT_ENGRAVING_MAX)}</span>
        </div>
        {error ? (
          <p id="box-engraving-error" role="alert" className="mt-3 text-[14px] leading-5 text-error">{error}</p>
        ) : (
          <p className="mt-3 text-muted-dark text-[15px] sm:text-base leading-[1.9]">اگر درب بدون حکاکی را ترجیح می‌دهید، این فیلد را خالی بگذارید.</p>
        )}
      </div>

      <fieldset>
        <legend className="text-[14px] font-medium text-champagne-dark">فونت حکاکی</legend>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {engravingStyles.map((font) => {
            const isSelected = gift.engravingFont.id === font.id;
            return (
              <button
                key={font.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => dispatch({ type: "selectEngravingFont", font })}
                className={`border bg-ivory p-4 text-start ${isSelected ? "border-champagne bg-champagne/10" : "border-line hover:border-champagne/60"}`}
              >
                <span className="block font-serif text-3xl text-ink" style={{ fontFamily: font.family }}>Aa</span>
                <span className="mt-2 block text-[14px] text-ink">{font.name}</span>
                {isSelected ? <span className="mt-2 block text-[14px] text-champagne-dark">انتخاب‌شده</span> : null}
              </button>
            );
          })}
        </div>
      </fieldset>
      <p className="text-muted-dark text-[15px] sm:text-base leading-[1.9]">حکاکی {formatPrice(GIFT_ENGRAVING_FEE)} به مبلغ نمایشی اضافه می‌کند؛ با ورود متن، پیش‌نمایش درب به‌روز می‌شود.</p>
    </div>
  );
}

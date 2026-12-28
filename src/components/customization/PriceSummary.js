import { formatPrice } from "@/lib/format";

export default function PriceSummary({ price, onReset, children }) {
  return (
    <aside className="mt-6 border border-line bg-cream/65 p-6 sm:p-7" aria-label="خلاصه طراحی">
      <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-[14px] text-champagne-dark">قیمت نمایشی برآوردی</p>
          <p className="mt-2 text-[14px] text-muted-dark">با انتخاب‌های شما به‌روز می‌شود</p>
        </div>
        <p aria-live="polite" aria-atomic="true" className="shrink-0 font-serif text-[24px] leading-[1.4] text-ink sm:text-[28px]">
          {formatPrice(price)}
        </p>
      </div>
      <div className="mt-5">{children}</div>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 min-h-11 w-full border border-ink px-4 py-3 text-[14px] text-ink transition-colors hover:bg-ink hover:text-ivory"
      >
        بازنشانی طراحی
      </button>
      <p className="mt-4 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
        فقط نسخه نمایشی در مرورگر. پرداخت یا پردازش سفارشی انجام نمی‌شود.
      </p>
    </aside>
  );
}

import { getJewelryDescription } from "@/lib/gift";
import { formatPrice } from "@/lib/format";
import { CheckIcon } from "@/components/Icons";

export default function GiftReviewStep({ gift, bracelet, necklace, pricing, onEdit }) {
  const rows = [
    {
      label: "زیور انتخاب‌شده",
      value: getJewelryDescription(gift, bracelet, necklace),
      step: 0,
    },
    {
      label: "جعبه هدیه",
      value: `${gift.boxStyle.name} · ${gift.boxColor.name}`,
      step: 1,
    },
    {
      label: "متن حکاکی",
      value: gift.engraving.trim() || "هیچ",
      step: 2,
    },
    {
      label: "نام گیرنده",
      value: gift.includeCard ? gift.recipient.trim() || "شخصی‌سازی‌نشده" : "کارت هدیه اضافه نشده",
      step: 3,
    },
    {
      label: "پیام هدیه",
      value: gift.includeCard ? gift.message.trim() || "شخصی‌سازی‌نشده" : "کارت هدیه اضافه نشده",
      step: 3,
    },
  ];
  const breakdown = [
    ["زیور", pricing.jewelry],
    ["جعبه هدیه", pricing.box],
    ["حکاکی", pricing.engraving],
    ["کارت هدیه", pricing.card],
  ];

  return (
    <div>
      <div role="status" className="mb-6 flex items-start gap-3 border border-champagne/50 bg-champagne/10 p-4 text-champagne-dark">
        <CheckIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <div>
          <p className="font-serif text-ink card-title">هدیه شما کامل است.</p>
          <p className="mt-1 text-[15px] sm:text-base leading-[1.9]">جزئیات زیر را بررسی کنید. این فقط یک پیش‌نمایش در مرورگر است؛ سفارشی ثبت نمی‌شود.</p>
        </div>
      </div>
      <dl className="divide-y divide-line border-y border-line">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-2 py-4 sm:grid-cols-[130px_1fr_auto] sm:items-start sm:gap-4">
            <dt className="text-[14px] text-champagne-dark">{row.label}</dt>
            <dd className="whitespace-pre-wrap text-ink text-[15px] sm:text-base leading-[1.9]">{row.value}</dd>
            <button
              type="button"
              onClick={() => onEdit(row.step)}
              aria-label={`ویرایش ${row.label}`}
              className="inline-flex min-h-11 w-fit items-center text-[14px] text-muted-dark underline decoration-line underline-offset-4 transition-colors hover:text-champagne-dark"
            >
              ویرایش
            </button>
          </div>
        ))}
      </dl>

      <div className="soft-panel mt-6 p-5">
        <h3 className="font-serif text-ink card-title">جزئیات قیمت نمایشی</h3>
        <dl className="mt-4 space-y-3 text-[15px] sm:text-base leading-[1.9]">
          {breakdown.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4">
              <dt className="text-muted-dark">{label}</dt>
              <dd className="text-ink">{formatPrice(value)}</dd>
            </div>
          ))}
          <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
            <dt className="text-[14px] text-champagne-dark">مبلغ نهایی نمایشی برآوردی</dt>
            <dd aria-live="polite" className="font-serif text-[24px] leading-[1.4] text-ink">{formatPrice(pricing.total)}</dd>
          </div>
        </dl>
      </div>
      <p className="mt-4 text-muted-dark text-[15px] sm:text-base leading-[1.9]">این فقط یک پیش‌نمایش در مرورگر است. پرداخت، تسویه یا پردازش سفارشی متصل نیست.</p>
    </div>
  );
}

import { getJewelryDescription } from "@/lib/gift";
import { formatPrice } from "@/lib/format";
import { CheckIcon } from "@/components/Icons";

export default function GiftReviewStep({ gift, bracelet, necklace, pricing, onEdit }) {
  const rows = [
    {
      label: "Selected jewelry",
      value: getJewelryDescription(gift, bracelet, necklace),
      step: 0,
    },
    {
      label: "Gift box",
      value: `${gift.boxStyle.name} · ${gift.boxColor.name}`,
      step: 1,
    },
    {
      label: "Engraved text",
      value: gift.engraving.trim() || "None",
      step: 2,
    },
    {
      label: "Recipient name",
      value: gift.includeCard ? gift.recipient.trim() || "Not personalized" : "Gift card not included",
      step: 3,
    },
    {
      label: "Gift message",
      value: gift.includeCard ? gift.message.trim() || "Not personalized" : "Gift card not included",
      step: 3,
    },
  ];
  const breakdown = [
    ["Jewelry", pricing.jewelry],
    ["Gift box", pricing.box],
    ["Engraving", pricing.engraving],
    ["Gift card", pricing.card],
  ];

  return (
    <div>
      <div role="status" className="mb-6 flex items-start gap-3 border border-champagne/50 bg-champagne/10 p-4 text-champagne-dark">
        <CheckIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <div>
          <p className="font-serif text-2xl text-ink">Your gift, complete.</p>
          <p className="mt-1 text-xs leading-5">Review the details below. This is a frontend preview only; no order will be placed.</p>
        </div>
      </div>
      <dl className="divide-y divide-line border-y border-line">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-2 py-4 sm:grid-cols-[130px_1fr_auto] sm:items-start sm:gap-4">
            <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-champagne-dark">{row.label}</dt>
            <dd className="whitespace-pre-wrap text-sm leading-6 text-ink">{row.value}</dd>
            <button
              type="button"
              onClick={() => onEdit(row.step)}
              aria-label={`Edit ${row.label.toLowerCase()}`}
              className="inline-flex min-h-11 w-fit items-center text-[0.6rem] uppercase tracking-[0.14em] text-muted-dark underline decoration-line underline-offset-4 transition-colors hover:text-champagne-dark"
            >
              Edit
            </button>
          </div>
        ))}
      </dl>

      <div className="soft-panel mt-6 p-5">
        <h3 className="font-serif text-2xl text-ink">Demo price breakdown</h3>
        <dl className="mt-4 space-y-3 text-xs">
          {breakdown.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4">
              <dt className="text-muted-dark">{label}</dt>
              <dd className="text-ink">{formatPrice(value)}</dd>
            </div>
          ))}
          <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
            <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-champagne-dark">Estimated total demo price</dt>
            <dd aria-live="polite" className="font-serif text-3xl text-ink">{formatPrice(pricing.total)}</dd>
          </div>
        </dl>
      </div>
      <p className="mt-4 text-xs leading-5 text-muted-dark">This is a frontend preview only. No checkout, payment, or order processing is connected.</p>
    </div>
  );
}

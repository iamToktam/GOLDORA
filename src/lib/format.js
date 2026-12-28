const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

export function toPersianDigits(value) {
  return String(value).replace(/\d/g, (digit) => persianDigits[Number(digit)]);
}

export function formatNumber(value) {
  return new Intl.NumberFormat("fa-IR").format(value);
}

const variantLabels = {
  "Size 5": "سایز ۵",
  "Size 6": "سایز ۶",
  "Size 7": "سایز ۷",
  "Size 8": "سایز ۸",
  "Size 9": "سایز ۹",
  "40 cm": "۴۰ سانتی‌متر",
  "42 cm": "۴۲ سانتی‌متر",
  "45 cm": "۴۵ سانتی‌متر",
  Standard: "استاندارد",
  Adjustable: "قابل تنظیم",
};

export function formatVariant(variant) {
  return variantLabels[variant] || variant;
}

export function formatPrice(price) {
  const formatted = new Intl.NumberFormat("fa-IR", {
    maximumFractionDigits: 0,
  }).format(price);
  return `${formatted} دلار`;
}

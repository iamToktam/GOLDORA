import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "حساب خصوصی مشتری",
  description:
    "پیش‌نمایش خصوصی مشتریان GOLDORA را برای جزئیات ذخیره‌شده، سفارش‌های اختصاصی و ترجیحات آتلیه ببینید.",
  path: "/account",
  image: "/images/account-atelier.webp",
  imageAlt: "سالن آفتابی GOLDORA با طاق‌های نمایش تراورتن",
});

export default function AccountLayout({ children }) {
  return children;
}

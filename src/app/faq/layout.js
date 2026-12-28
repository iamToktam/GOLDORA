import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "پرسش‌های متداول",
  description:
    "پاسخ پرسش‌ها درباره طلای توپر GOLDORA، زمان ساخت اختصاصی آتلیه، ارسال بیمه‌شده، بازگرداندن و نگهداری زیور را بیابید.",
  path: "/faq",
});

export default function FaqLayout({ children }) {
  return children;
}

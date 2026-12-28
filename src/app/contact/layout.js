import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "تماس با ما",
  description:
    "برای سفارش‌های اختصاصی، پرسش‌های سفارش، نگهداری زیور و وقت‌های خصوصی آتلیه با خدمات مشتریان GOLDORA تماس بگیرید.",
  path: "/contact",
});

export default function ContactLayout({ children }) {
  return children;
}

import DesignerShell from "@/components/customization/DesignerShell";
import GiftFlow from "@/components/customization/GiftFlow";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "بسته‌بندی هدیه شخصی‌سازی‌شده",
  description:
    "هدیه GOLDORA خود را با زیور شخصی‌سازی‌شده، جعبه شیک، حکاکی درب و کارت هدیه شخصی در پیش‌نمایش مرحله‌به‌مرحله بسازید.",
  path: "/customize/gift",
  image: "/images/gift-editorial.webp",
  imageAlt: "استایل هدیه زیور طلا برای طراح بسته‌بندی شخصی GOLDORA",
});

export default function GiftPackagingPage() {
  return (
    <DesignerShell
      eyebrow="آتلیه GOLDORA · شخصی‌سازی هدیه"
      title="هدیه‌ای شخصی‌سازی‌شده."
      description="زیور شخصی‌سازی‌شده خود را با جعبه‌ای سنجیده، درب حکاکی‌شده و یادداشتی برای عزیزتان همراه کنید. هر جزئیات، پیش‌نمایش تعاملی و مبلغ نمایشی را به‌روز می‌کند."
    >
      <GiftFlow />
    </DesignerShell>
  );
}

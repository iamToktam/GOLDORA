import DesignerShell from "@/components/customization/DesignerShell";
import NameNecklaceDesigner from "@/components/customization/NameNecklaceDesigner";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "طراح گردنبند اسمی",
  description:
    "گردنبند اسمی شخصی GOLDORA را با انتخاب زنجیر، قاب آویز، فونت و پرداخت طلا بسازید و پیش‌نمایش تعاملی دوبعدی را ببینید.",
  path: "/customize/name-necklace",
  image: "/images/necklace-aurelia.webp",
  imageAlt: "گردنبند آویز طلا، الهام‌گرفته از طراح گردنبند اسمی GOLDORA",
});

export default function NameNecklaceDesignerPage() {
  return (
    <DesignerShell
      eyebrow="آتلیه GOLDORA · طراح تعاملی"
      title="نامتان را در طلا بنویسید."
      description="گردنبند را با نام، شکل آویز و پرداخت دلخواه شخصی کنید. پیش‌نمایش و قیمت برآوردی همزمان با طراحی به‌روز می‌شوند."
    >
      <NameNecklaceDesigner />
    </DesignerShell>
  );
}

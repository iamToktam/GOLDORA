import BraceletDesigner from "@/components/customization/BraceletDesigner";
import DesignerShell from "@/components/customization/DesignerShell";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "طراح دستبند",
  description:
    "دستبند GOLDORA را آنلاین طراحی کنید: زنجیر انتخاب کنید، آویزها را اضافه و جابه‌جا کنید و پیش‌نمایش تعاملی دوبعدی را با قیمت نمایشی ببینید.",
  path: "/customize/bracelet",
  image: "/images/bracelet-serene.webp",
  imageAlt: "دستبند طلای ظریف، الهام‌بخش طراح دستبند GOLDORA",
});

export default function BraceletDesignerPage() {
  return (
    <DesignerShell
      eyebrow="آتلیه GOLDORA · طراح تعاملی"
      title="دستبند خود را طراحی کنید."
      description="زنجیر انتخاب کنید، آویزها را به ترتیب دلخواه بیفزایید و شکل قطعه را ببینید. هر انتخاب، پیش‌نمایش و قیمت نمایشی را فوراً به‌روز می‌کند."
    >
      <BraceletDesigner />
    </DesignerShell>
  );
}

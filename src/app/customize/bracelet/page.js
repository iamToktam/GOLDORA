import BraceletDesigner from "@/components/customization/BraceletDesigner";
import DesignerShell from "@/components/customization/DesignerShell";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Bracelet Designer",
  description:
    "Design a GOLDORA bracelet online: choose a chain, add and reorder charms, and see a live 2D preview with demo pricing.",
  path: "/customize/bracelet",
  image: "/images/bracelet-serene.webp",
  imageAlt: "Fine gold bracelet used as inspiration for the GOLDORA bracelet designer",
});

export default function BraceletDesignerPage() {
  return (
    <DesignerShell
      eyebrow="The GOLDORA atelier · Live designer"
      title="Design your bracelet."
      description="Choose a chain, add charms in the order you love, and watch your piece take shape. Every selection updates the preview and demo price instantly."
    >
      <BraceletDesigner />
    </DesignerShell>
  );
}

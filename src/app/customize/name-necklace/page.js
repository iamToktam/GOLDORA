import DesignerShell from "@/components/customization/DesignerShell";
import NameNecklaceDesigner from "@/components/customization/NameNecklaceDesigner";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Name Necklace Designer",
  description:
    "Create a personalized GOLDORA name necklace with a choice of chain, pendant plate, font, and gold finish, plus a live 2D preview.",
  path: "/customize/name-necklace",
  image: "/images/necklace-aurelia.webp",
  imageAlt: "Gold pendant necklace inspired by the GOLDORA name necklace designer",
});

export default function NameNecklaceDesignerPage() {
  return (
    <DesignerShell
      eyebrow="The GOLDORA atelier · Live designer"
      title="Name it in gold."
      description="Make a necklace personal with your name, a pendant shape, and a finish that feels like you. Your preview and estimated price update as you design."
    >
      <NameNecklaceDesigner />
    </DesignerShell>
  );
}

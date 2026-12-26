import DesignerShell from "@/components/customization/DesignerShell";
import NameNecklaceDesigner from "@/components/customization/NameNecklaceDesigner";

export const metadata = {
  title: "Name Necklace Designer",
  description:
    "Create a personalized GOLDORA name necklace: select a chain, plate, font, and gold finish with a live 2D preview and demo pricing.",
};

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

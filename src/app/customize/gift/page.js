import DesignerShell from "@/components/customization/DesignerShell";
import GiftFlow from "@/components/customization/GiftFlow";

export const metadata = {
  title: "Personalized Gift Packaging",
  description:
    "Create a personalized GOLDORA gift with your customized jewelry, an elegant box, lid engraving, and a personal gift card.",
};

export default function GiftPackagingPage() {
  return (
    <DesignerShell
      eyebrow="The GOLDORA atelier · Gift personalization"
      title="A gift, made personal."
      description="Bring your customized jewelry together with a considered box, an engraved lid, and a note for someone special. Every detail updates the live preview and demo total."
    >
      <GiftFlow />
    </DesignerShell>
  );
}

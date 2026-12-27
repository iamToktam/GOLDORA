import DesignerShell from "@/components/customization/DesignerShell";
import GiftFlow from "@/components/customization/GiftFlow";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Personalized Gift Packaging",
  description:
    "Create a GOLDORA gift with customized jewelry, an elegant box, lid engraving, and a personal gift card in a live step-by-step preview.",
  path: "/customize/gift",
  image: "/images/gift-editorial.webp",
  imageAlt: "Gold jewelry gift styling for the GOLDORA personalized packaging designer",
});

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

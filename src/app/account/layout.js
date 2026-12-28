import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Private Client Account",
  description:
    "Access the GOLDORA private client preview for saved details, bespoke commissions, and atelier preferences.",
  path: "/account",
  image: "/images/account-atelier.webp",
  imageAlt: "GOLDORA sunlit showroom with arched travertine display niches",
});

export default function AccountLayout({ children }) {
  return children;
}

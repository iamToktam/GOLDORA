import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact GOLDORA client care for bespoke commissions, order questions, jewelry care, and private atelier appointments.",
  path: "/contact",
});

export default function ContactLayout({ children }) {
  return children;
}

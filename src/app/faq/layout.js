import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Find answers about GOLDORA solid 18k gold, bespoke atelier timelines, insured delivery, returns, and jewelry care.",
  path: "/faq",
});

export default function FaqLayout({ children }) {
  return children;
}

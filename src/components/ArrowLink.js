import Link from "next/link";
import { ArrowUpRight } from "./Icons";

export default function ArrowLink({
  href,
  children,
  className = "",
  inverted = false,
  variant,
}) {
  const selectedVariant = variant || (inverted ? "inverted" : "text");
  const variantClass = {
    text: inverted
      ? "link-arrow text-ivory hover:border-champagne hover:text-champagne"
      : "link-arrow text-ink",
    primary: "btn btn-primary",
    secondary: "btn btn-secondary",
    inverted: "btn btn-inverted",
  }[selectedVariant] || "link-arrow text-ink";

  return (
    <Link
      href={href}
      className={`group ${variantClass} ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5" />
    </Link>
  );
}

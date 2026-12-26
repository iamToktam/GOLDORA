import Link from "next/link";
import { ArrowUpRight } from "./Icons";

export default function ArrowLink({ href, children, className = "", inverted = false }) {
  const color = inverted
    ? "text-ivory hover:text-champagne"
    : "text-ink hover:text-champagne-dark";

  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center gap-3 border-b border-champagne/60 pb-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] transition-colors ${color} ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

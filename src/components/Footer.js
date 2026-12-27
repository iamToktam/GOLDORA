import Link from "next/link";
import { ArrowUpRight } from "./Icons";

const topLinks = [
  { href: "/collection/necklaces", label: "Necklaces" },
  { href: "/collection/rings", label: "Rings" },
  { href: "/collection/earrings", label: "Earrings" },
  { href: "/collection/bracelets", label: "Bracelets" },
];

const utilityLinks = [
  { href: "/#story", label: "Our Story" },
  { href: "/collection", label: "Collection" },
  { href: "/customize", label: "Bespoke Atelier" },
  { href: "/customize/bracelet", label: "Bracelet Designer" },
  { href: "/customize/name-necklace", label: "Name Necklaces" },
  { href: "/journal/choosing-gold-jewelry-as-a-gift", label: "Gift Guide" },
];

export default function Footer() {
  return (
    <footer className="bg-stone text-ink">
      <div className="shell pt-10 pb-8 sm:pt-14 sm:pb-10">
        {/* Top minimal navigation row */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Footer categories" className="flex flex-wrap gap-x-7 gap-y-2">
            {topLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-ink transition-opacity hover:opacity-75"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <a
            href="#main-content"
            className="inline-flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ink/80 transition-opacity hover:opacity-75"
          >
            <span>Back to top</span>
            <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" />
          </a>
        </div>

        {/* Massive full-width editorial wordmark */}
        <div className="my-8 overflow-hidden sm:my-10">
          <Link
            href="/"
            aria-label="GOLDORA home"
            className="block w-full select-none text-center font-serif text-[19.5vw] leading-[0.82] uppercase tracking-[-0.03em] text-ink transition-opacity hover:opacity-90 lg:text-[17.5vw] 2xl:text-[16.5rem]"
          >
            GOLDORA
          </Link>
        </div>

        {/* Minimal utility links */}
        <div className="flex flex-col gap-4 border-b border-ink/20 pb-7 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Footer links" className="flex flex-wrap gap-x-6 gap-y-2">
            {utilityLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.68rem] text-ink/80 transition-opacity hover:opacity-70"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[0.68rem] text-ink/80">
            <Link
              href="/journal/choosing-gold-jewelry-as-a-gift#gold-guide"
              className="transition-opacity hover:opacity-70"
            >
              Gold Guide
            </Link>
            <Link
              href="/journal/choosing-gold-jewelry-as-a-gift#care"
              className="transition-opacity hover:opacity-70"
            >
              Jewelry Care
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <p className="pt-6 text-center text-[0.62rem] tracking-[0.06em] text-ink/75">
          © 2026 GOLDORA Jewelry. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

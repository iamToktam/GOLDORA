import Link from "next/link";
import { ArrowUpRight } from "./Icons";
import FooterNewsletter from "./FooterNewsletter";

const footerSections = [
  {
    title: "Explore",
    links: [
      { href: "/collection", label: "Collection" },
      { href: "/collection/necklaces", label: "Necklaces" },
      { href: "/collection/rings", label: "Rings" },
      { href: "/collection/earrings", label: "Earrings" },
      { href: "/collection/bracelets", label: "Bracelets" },
    ],
  },
  {
    title: "Bespoke Atelier",
    links: [
      { href: "/customize", label: "Bespoke Atelier" },
      { href: "/customize/bracelet", label: "Bracelet Designer" },
      { href: "/customize/name-necklace", label: "Name Necklaces" },
      { href: "/customize/gift", label: "Gift Studio" },
    ],
  },
  {
    title: "About Goldora",
    links: [
      { href: "/#story", label: "Our Story" },
      {
        href: "/journal/choosing-gold-jewelry-as-a-gift",
        label: "Journal",
      },
      {
        href: "/journal/choosing-gold-jewelry-as-a-gift#gold-guide",
        label: "Gold Guide",
      },
      {
        href: "/journal/choosing-gold-jewelry-as-a-gift#care",
        label: "Jewelry Care",
      },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "My Account",
    links: [{ href: "/account", label: "My Account" }],
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-cream text-ink">
      <div className="mx-auto w-full max-w-[1280px] px-6 pb-7 pt-9 sm:px-10 sm:pt-12 lg:px-14 lg:pb-9 lg:pt-14">
        <div className="lg:grid lg:grid-cols-12 lg:gap-10 lg:pb-12">
          <div className="pb-7 text-center lg:col-span-4 lg:pb-0 lg:pr-6 lg:text-left">
            <Link
              href="/"
              aria-label="GOLDORA home"
              className="inline-block font-sans text-[28px] font-normal uppercase leading-none tracking-[0.22em] text-champagne-dark transition-opacity hover:opacity-75 sm:text-[30px]"
            >
              GOLDORA
            </Link>
            <div className="mt-4 space-y-1.5 text-sm leading-relaxed text-muted-dark">
              <p>Jewelry, made personal.</p>
              <p>Timeless pieces. Meaningful details.</p>
            </div>
          </div>

          <hr className="mb-7 border-0 border-t border-line lg:hidden" />

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-8 gap-y-8 py-7 lg:col-span-8 lg:grid-cols-4 lg:py-0"
          >
            {footerSections.map((section) => (
              <div key={section.title}>
                <h2 className="mb-3.5 font-sans text-[13px] font-semibold uppercase tracking-wider text-champagne-dark">
                  {section.title}
                </h2>
                <ul className="space-y-2.5 text-[14px] leading-snug text-ink sm:text-[15px] lg:text-[14px]">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-champagne-dark"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <hr className="border-0 border-t border-line" />

        <div className="py-7 text-center lg:flex lg:items-center lg:justify-between lg:gap-12 lg:py-10 lg:text-left">
          <div className="mx-auto max-w-md lg:mx-0">
            <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-champagne-dark">
              The Goldora Letter
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-dark">
              Discover new collections, stories &amp; inspiration.
            </p>
          </div>
          <FooterNewsletter />
        </div>

        <hr className="border-0 border-t border-line" />

        <div className="flex flex-col gap-3 pt-6 text-center text-[13px] leading-relaxed text-muted-dark sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <span>© 2026 GOLDORA</span>
          <a
            href="#main-content"
            className="inline-flex items-center justify-center gap-2 transition-colors hover:text-champagne-dark sm:justify-start"
          >
            <span>Back to top</span>
            <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" />
          </a>
        </div>
      </div>
    </footer>
  );
}

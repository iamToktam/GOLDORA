import Link from "next/link";
import Logo from "./Logo";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { href: "/collection", label: "The collection" },
      { href: "/collection/necklaces", label: "Necklaces" },
      { href: "/collection/rings", label: "Rings" },
      { href: "/collection/earrings", label: "Earrings" },
      { href: "/collection/bracelets", label: "Bracelets" },
    ],
  },
  {
    title: "The atelier",
    links: [
      { href: "/#story", label: "Our story" },
      { href: "/customize", label: "Customization" },
      { href: "/customize#process", label: "The process" },
      { href: "/journal/choosing-gold-jewelry-as-a-gift", label: "Gift journal" },
    ],
  },
  {
    title: "Care & guidance",
    links: [
      { href: "/journal/choosing-gold-jewelry-as-a-gift#gold-guide", label: "Gold guide" },
      { href: "/journal/choosing-gold-jewelry-as-a-gift#care", label: "Jewelry care" },
      { href: "/journal/choosing-gold-jewelry-as-a-gift#gift-guide", label: "Choosing a gift" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:py-24">
        <div className="grid gap-12 border-b border-ivory/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_2fr] lg:gap-20">
          <div>
            <Logo className="text-ivory" />
            <p className="mt-7 max-w-xs font-serif text-3xl leading-tight text-ivory/90">
              Gold with a memory of its own.
            </p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-ivory/80">
              Considered fine jewelry for everyday rituals, meaningful gifts, and the pieces you make your own.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="font-sans text-[0.62rem] font-medium uppercase tracking-[0.22em] text-champagne">
                  {group.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-11 items-center text-xs leading-5 text-ivory/85 transition-colors hover:text-ivory"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-[0.62rem] uppercase tracking-[0.16em] text-ivory/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 GOLDORA. All rights reserved.</p>
          <p>Designed for the moments that matter.</p>
        </div>
      </div>
    </footer>
  );
}

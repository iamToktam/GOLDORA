"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { ArrowUpRight, CloseIcon, MenuIcon } from "./Icons";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/collection", label: "Collection" },
  { href: "/customize", label: "Customize" },
  { href: "/journal/choosing-gold-jewelry-as-a-gift", label: "Journal" },
];

function isCurrentPath(pathname, href) {
  if (href === "/") return pathname === "/";
  if (href === "/collection") {
    return pathname.startsWith("/collection") || pathname.startsWith("/product/");
  }
  return pathname.startsWith(href);
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="relative z-50 border-b border-line/80 bg-ivory">
      <div className="bg-ink text-ivory">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-2.5 text-[0.58rem] uppercase tracking-[0.18em] sm:px-10">
          <p>Fine jewelry, made personal</p>
          <Link
            href="/customize"
            className="hidden items-center gap-2 transition-colors hover:text-champagne sm:inline-flex"
          >
            The bespoke atelier
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 sm:px-10 lg:py-6">
        <Logo />

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => {
            const current = isCurrentPath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`inline-flex min-h-11 items-center text-[0.66rem] uppercase tracking-[0.18em] transition-colors hover:text-champagne-dark ${
                  current ? "text-champagne-dark" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/collection"
          className="hidden items-center gap-3 border-b border-champagne/60 pb-2 text-[0.62rem] uppercase tracking-[0.18em] transition-colors hover:text-champagne-dark lg:inline-flex"
        >
          Shop the edit
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:border-champagne hover:text-champagne-dark lg:hidden"
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {menuOpen ? (
        <div
          id="mobile-navigation"
          className="max-h-[75vh] overflow-y-auto border-t border-line bg-ivory px-6 pb-8 pt-2 sm:px-10 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
                className={`flex min-h-12 items-center border-b border-line/70 font-serif text-2xl transition-colors hover:text-champagne-dark ${
                  isCurrentPath(pathname, item.href) ? "text-champagne-dark" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/customize#process"
            onClick={() => setMenuOpen(false)}
            className="mt-6 inline-flex min-h-11 items-center gap-3 text-[0.65rem] uppercase tracking-[0.18em] text-champagne-dark"
          >
            Discover the bespoke process
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      ) : null}
    </header>
  );
}

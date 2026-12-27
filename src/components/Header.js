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
  const menuRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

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

  function openMenu() {
    setMenuOpen(true);
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        menuRef.current?.querySelector("a")?.focus();
      });
    }
  }

  return (
    <header className="relative z-50 border-b border-line/80 bg-ivory/95 backdrop-blur-md">
      <div className="bg-ink text-ivory">
        <div className="shell flex min-h-9 items-center justify-between gap-4 py-2 text-[0.56rem] uppercase tracking-[0.18em]">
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

      <div className="shell grid grid-cols-[1fr_auto] items-center py-4 sm:py-5 lg:grid-cols-[1fr_auto_1fr] lg:py-6">
        <Logo />

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => {
            const current = isCurrentPath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`relative inline-flex min-h-11 items-center text-[0.64rem] uppercase tracking-[0.18em] transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-champagne after:transition-transform hover:text-champagne-dark hover:after:scale-x-100 ${
                  current ? "text-champagne-dark after:scale-x-100" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/collection"
          className="hidden items-center justify-self-end gap-3 border-b border-champagne/60 pb-2 text-[0.62rem] uppercase tracking-[0.18em] transition-colors hover:text-champagne-dark lg:inline-flex"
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
          onClick={() => (menuOpen ? setMenuOpen(false) : openMenu())}
          className="inline-flex h-11 w-11 items-center justify-center justify-self-end border border-line text-ink transition-colors hover:border-champagne hover:text-champagne-dark lg:hidden"
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {menuOpen ? (
        <div
          ref={menuRef}
          id="mobile-navigation"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-line bg-ivory px-6 pb-8 pt-3 shadow-[0_20px_50px_rgba(31,33,29,0.08)] sm:px-10 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
                className={`flex min-h-14 items-center justify-between border-b border-line/70 font-serif text-3xl transition-colors hover:text-champagne-dark ${
                  isCurrentPath(pathname, item.href) ? "text-champagne-dark" : "text-ink"
                }`}
              >
                <span>{item.label}</span>
                <span className="font-sans text-[0.58rem] tracking-[0.16em] text-muted-dark">0{index + 1}</span>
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

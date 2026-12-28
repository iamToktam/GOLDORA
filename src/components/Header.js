"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { products } from "@/data/products";
import { isCurrentPath, normalizePath } from "@/lib/navigation";
import CartDrawer from "./CartDrawer";
import useDrawer from "@/hooks/useDrawer";
import { ArrowRight, CloseIcon } from "./Icons";

const CART_STORAGE_KEY = "goldora_cart_v1";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/collection", label: "Collection" },
  { href: "/customize", label: "Atelier" },
  { href: "/our-story", label: "Our Story" },
  { href: "/journal/choosing-gold-jewelry-as-a-gift", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

const categoryLinks = [
  { href: "/collection/necklaces", label: "Necklaces" },
  { href: "/collection/rings", label: "Rings" },
  { href: "/collection/earrings", label: "Earrings" },
  { href: "/collection/bracelets", label: "Bracelets" },
];

function getDefaultSampleCart() {
  const sampleOne = products.find(
    (product) => product.category === "necklaces",
  );
  const sampleTwo = products.find((product) => product.category === "rings");
  const seeded = [];

  if (sampleOne) {
    seeded.push({
      slug: sampleOne.slug,
      name: sampleOne.name,
      price: sampleOne.price,
      image: sampleOne.image,
      imageAlt: sampleOne.imageAlt,
      material: sampleOne.material,
      variant: "42 cm",
      quantity: 1,
    });
  }
  if (sampleTwo) {
    seeded.push({
      slug: sampleTwo.slug,
      name: sampleTwo.name,
      price: sampleTwo.price,
      image: sampleTwo.image,
      imageAlt: sampleTwo.imageAlt,
      material: sampleTwo.material,
      variant: "Size 6",
      quantity: 1,
    });
  }
  return seeded;
}

function readCartFromStorage() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === null) {
      const seeded = getDefaultSampleCart();
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function AccountIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.35"
    >
      <circle cx="12" cy="8" r="3.75" />
      <path
        d="M5 19.5c0-3.2 3.1-5.25 7-5.25s7 2.05 7 5.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BagIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.35"
    >
      <path
        d="M6 8h12l1 12.5H5L6 8Z"
        strokeLinejoin="round"
      />
      <path
        d="M9 8V6.5a3 3 0 0 1 6 0V8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const currentPath = normalizePath(pathname);
  const showNavigation = currentPath !== "/faq";
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const menuButtonRef = useRef(null);
  const menuPanelRef = useRef(null);
  const closeButtonRef = useRef(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const currentProduct = products.find(
    (product) => currentPath === `/product/${product.slug}`,
  );

  useDrawer({
    open: menuOpen,
    onClose: closeMenu,
    panelRef: menuPanelRef,
    initialFocusRef: closeButtonRef,
  });

  const syncCart = useCallback(() => {
    setCartItems(readCartFromStorage());
  }, []);

  useEffect(() => {
    const initialCartFrame = window.requestAnimationFrame(syncCart);

    function handleCartUpdated() {
      syncCart();
    }

    function handleOpenCart() {
      syncCart();
      setMenuOpen(false);
      setCartOpen(true);
    }

    window.addEventListener("goldora:cart-updated", handleCartUpdated);
    window.addEventListener("goldora:open-cart", handleOpenCart);
    window.addEventListener("storage", handleCartUpdated);

    return () => {
      window.cancelAnimationFrame(initialCartFrame);
      window.removeEventListener("goldora:cart-updated", handleCartUpdated);
      window.removeEventListener("goldora:open-cart", handleOpenCart);
      window.removeEventListener("storage", handleCartUpdated);
    };
  }, [syncCart]);

  useEffect(() => {
    const routeFrame = window.requestAnimationFrame(() => {
      setMenuOpen(false);
      setCartOpen(false);
    });
    return () => window.cancelAnimationFrame(routeFrame);
  }, [pathname]);

  function openMenu() {
    setCartOpen(false);
    setMenuOpen(true);
  }

  function persistCart(nextItems) {
    setCartItems(nextItems);
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextItems));
      window.dispatchEvent(new Event("goldora:cart-updated"));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }

  function handleUpdateQuantity(slug, variant, nextQuantity) {
    if (nextQuantity <= 0) {
      handleRemoveItem(slug, variant);
      return;
    }
    const nextItems = cartItems.map((item) =>
      item.slug === slug && item.variant === variant
        ? { ...item, quantity: nextQuantity }
        : item,
    );
    persistCart(nextItems);
  }

  function handleRemoveItem(slug, variant) {
    const nextItems = cartItems.filter(
      (item) => !(item.slug === slug && item.variant === variant),
    );
    persistCart(nextItems);
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/80 bg-ivory/95 text-ink backdrop-blur-md transition-colors">
        <div className="shell flex h-16 items-center justify-between sm:h-20">
          {/* Brand Logo */}
          <Link
            href="/"
            aria-label="GOLDORA home"
            className="inline-flex min-h-11 items-center gap-3 font-serif text-lg uppercase tracking-[0.18em] text-ink transition-opacity hover:opacity-70 sm:text-2xl sm:tracking-[0.24em]"
          >
            <Image
              src="/images/goldora-emblem.png"
              alt=""
              width={40}
              height={40}
              sizes="40px"
              priority
              className="h-8 w-8 shrink-0 rounded-full object-contain sm:h-10 sm:w-10"
            />
            <span>GOLDORA</span>
          </Link>

          {/* Desktop Horizontal Navigation */}
          {showNavigation ? (
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-6 lg:flex xl:gap-9"
            >
              {navigation.map((item) => {
                const current = isCurrentPath(currentPath, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`relative inline-flex min-h-11 items-center text-[0.62rem] font-medium uppercase tracking-[0.16em] transition-colors after:absolute after:inset-x-0 after:bottom-2.5 after:h-px after:origin-left after:bg-ink after:transition-transform after:duration-300 xl:text-[0.68rem] xl:tracking-[0.2em] ${
                      current
                        ? "text-ink after:scale-x-100"
                        : "text-ink/75 after:scale-x-0 hover:text-ink hover:after:scale-x-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          ) : null}

          {/* Right Actions: Account, Shopping Bag & Mobile Menu */}
          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              href="/account"
              aria-label="Account"
              aria-current={currentPath === "/account" ? "page" : undefined}
              className={`inline-flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-65 ${
                currentPath === "/account" ? "text-champagne-dark" : "text-ink"
              }`}
            >
              <AccountIcon />
            </Link>

            <button
              type="button"
              aria-label={`Open shopping bag (${totalBagCount} items)`}
              aria-haspopup="dialog"
              aria-expanded={cartOpen}
              aria-controls="cart-drawer"
              onClick={() => {
                setMenuOpen(false);
                setCartOpen(true);
              }}
              className="relative inline-flex h-11 w-11 items-center justify-center text-ink transition-opacity hover:opacity-65"
            >
              <BagIcon />
              {totalBagCount > 0 ? (
                <span className="absolute right-0.5 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[0.55rem] font-medium leading-none text-ivory">
                  {totalBagCount}
                </span>
              ) : null}
            </button>

            {/* Mobile Menu Trigger */}
            {showNavigation ? (
              <button
                ref={menuButtonRef}
                type="button"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={menuOpen}
                aria-controls="mobile-drawer"
                aria-haspopup="dialog"
                onClick={() => (menuOpen ? setMenuOpen(false) : openMenu())}
                className="inline-flex h-11 min-w-11 items-center justify-center gap-2 px-2 text-[0.66rem] font-medium uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-70 sm:px-0 lg:hidden"
              >
                <span className="sr-only sm:not-sr-only">Menu</span>
                <svg
                  aria-hidden="true"
                  className="h-4 w-5"
                  viewBox="0 0 20 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.35"
                >
                  <path d="M0 2h20M0 9h20" />
                </svg>
              </button>
            ) : null}
          </div>
        </div>
      </header>

      {/* Mobile and tablet Slide-Over Drawer */}
      {showNavigation && menuOpen ? (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close navigation backdrop"
            className="absolute inset-0 bg-ink/35 backdrop-blur-[2px]"
            onClick={closeMenu}
          />

          <div
            id="mobile-drawer"
            ref={menuPanelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between overflow-y-auto overscroll-contain bg-ivory px-7 py-6 text-ink shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-line pb-5">
                <span className="font-serif text-lg uppercase tracking-[0.24em] text-ink">
                  GOLDORA
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close navigation"
                  onClick={closeMenu}
                  className="inline-flex h-11 w-11 items-center justify-center text-ink transition-opacity hover:opacity-65"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile links" className="mt-6 flex flex-col">
                {navigation.map((item) => {
                  const current = isCurrentPath(currentPath, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={current ? "page" : undefined}
                      className={`flex min-h-11 items-center border-b border-line/70 py-3 font-serif text-xl uppercase tracking-[0.04em] transition-colors hover:text-champagne-dark ${
                        current ? "text-champagne-dark" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-8">
                <p className="eyebrow text-muted-dark">Categories</p>
                <ul className="mt-2 grid grid-cols-2 gap-x-4">
                  {categoryLinks.map((cat) => {
                    const current =
                      cat.href === `/collection/${currentProduct?.category}` ||
                      isCurrentPath(currentPath, cat.href);
                    return (
                      <li key={cat.href}>
                        <Link
                          href={cat.href}
                          onClick={closeMenu}
                          aria-current={current ? "page" : undefined}
                          className={`inline-flex min-h-11 items-center gap-2 text-xs uppercase tracking-[0.16em] transition-colors hover:text-champagne-dark ${
                            current ? "text-champagne-dark" : "text-ink/85"
                          }`}
                        >
                          <span>{cat.label}</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="mt-10 border-t border-line pt-6">
              <Link
                href="/customize/gift"
                onClick={closeMenu}
                className="btn btn-primary w-full"
              >
                <span>Gift Studio</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      {/* Mounting on open also resets the frontend-only checkout preview. */}
      {cartOpen ? (
        <CartDrawer
          open={cartOpen}
          onClose={closeCart}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />
      ) : null}
    </>
  );
}
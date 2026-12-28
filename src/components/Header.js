"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { isCurrentPath, normalizePath } from "@/lib/navigation";
import { formatNumber } from "@/lib/format";
import CartDrawer from "./CartDrawer";

const MobileMenu = dynamic(() => import("./MobileMenu"), { ssr: false });

const CART_STORAGE_KEY = "goldora_cart_v1";

const navigation = [
  { href: "/", label: "خانه" },
  { href: "/collection", label: "مجموعه" },
  { href: "/customize", label: "آتلیه" },
  { href: "/our-story", label: "داستان ما" },
  { href: "/journal/choosing-gold-jewelry-as-a-gift", label: "مجله" },
  { href: "/contact", label: "تماس با ما" },
];

const categoryLinks = [
  { href: "/collection/necklaces", label: "گردنبندها" },
  { href: "/collection/rings", label: "انگشترها" },
  { href: "/collection/earrings", label: "گوشواره‌ها" },
  { href: "/collection/bracelets", label: "دستبندها" },
];

function getDefaultSampleCart(products) {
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

function readCartFromStorage(products) {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === null) {
      const seeded = getDefaultSampleCart(products);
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

export default function Header({ demoCartProducts = [], productCategories = {} }) {
  const pathname = usePathname();
  const currentPath = normalizePath(pathname);
  const showNavigation = currentPath !== "/faq";
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const productSlug = currentPath.startsWith("/product/")
    ? currentPath.slice("/product/".length)
    : null;
  const currentCategory = productSlug
    ? productCategories[productSlug]
    : undefined;
  const currentProduct = currentCategory
    ? { category: currentCategory }
    : undefined;

  const syncCart = useCallback(() => {
    setCartItems(readCartFromStorage(demoCartProducts));
  }, [demoCartProducts]);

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

  function preloadMobileMenu() {
    void import("./MobileMenu");
  }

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
            aria-label="خانه GOLDORA"
            className="inline-flex min-h-11 items-center gap-3 font-serif text-lg text-ink transition-opacity hover:opacity-70 sm:text-2xl"
          >
            <Image
              src="/images/goldora-emblem.png"
              alt=""
              width={40}
              height={40}
              sizes="40px"
              className="h-8 w-8 shrink-0 rounded-full object-contain sm:h-10 sm:w-10"
            />
            <span dir="ltr">GOLDORA</span>
          </Link>

          {/* Desktop Horizontal Navigation */}
          {showNavigation ? (
            <nav
              aria-label="ناوبری اصلی"
              className="hidden items-center gap-6 lg:flex lg:gap-8 whitespace-nowrap"
            >
              {navigation.map((item) => {
                const current = isCurrentPath(currentPath, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`relative inline-flex min-h-11 items-center text-[14px] font-medium transition-colors after:absolute after:inset-x-0 after:bottom-2.5 after:h-px after:origin-center after:bg-ink after:transition-transform after:duration-300 sm:text-[15px] whitespace-nowrap ${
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
              aria-label="حساب کاربری"
              aria-current={currentPath === "/account" ? "page" : undefined}
              className={`inline-flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-65 ${
 currentPath === "/account" ? "text-champagne-dark" : "text-ink"
 }`}
            >
              <AccountIcon />
            </Link>

            <button
              type="button"
              aria-label={`باز کردن سبد خرید (${formatNumber(totalBagCount)} اقلام)`}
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
                <span className="absolute end-0.5 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[13px] font-medium leading-none text-ivory">
                  {formatNumber(totalBagCount)}
                </span>
              ) : null}
            </button>

            {/* Mobile Menu Trigger */}
            {showNavigation ? (
              <button
                type="button"
                aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
                aria-expanded={menuOpen}
                aria-controls="mobile-drawer"
                aria-haspopup="dialog"
                onPointerEnter={preloadMobileMenu}
                onFocus={preloadMobileMenu}
                onPointerDown={preloadMobileMenu}
                onClick={() => (menuOpen ? setMenuOpen(false) : openMenu())}
                className="inline-flex h-11 min-w-11 items-center justify-center gap-2 px-2 text-[14px] font-medium text-ink transition-opacity hover:opacity-70 sm:px-0 lg:hidden"
              >
                <span className="sr-only sm:not-sr-only">منو</span>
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
        <MobileMenu
          open={menuOpen}
          onClose={closeMenu}
          currentPath={currentPath}
          currentProduct={currentProduct}
          navigation={navigation}
          categoryLinks={categoryLinks}
        />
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
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckIcon, CloseIcon } from "./Icons";
import { formatPrice } from "@/lib/format";

export default function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
}) {
  const closeButtonRef = useRef(null);
  const [checkoutConfirmed, setCheckoutConfirmed] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!open) {
      setCheckoutConfirmed(false);
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      {/* Dimmed Backdrop */}
      <div
        className="absolute inset-0 bg-ink/35 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      {/* Slide-Over Panel */}
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory text-ink shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-6 py-5 sm:px-8">
          <div>
            <p className="eyebrow text-champagne-dark">Your selection</p>
            <h2 className="mt-1 font-serif text-2xl uppercase tracking-[0.04em] text-ink">
              Shopping Bag{" "}
              <span className="text-base text-muted-dark">({itemCount})</span>
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close shopping bag"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center text-ink transition-opacity hover:opacity-65"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-serif text-3xl text-ink">Your bag is empty.</p>
              <p className="mt-3 max-w-xs text-xs leading-6 text-muted-dark">
                Explore the collection to find a fine gold piece made for your
                everyday rituals.
              </p>
              <Link
                href="/collection"
                onClick={onClose}
                className="btn btn-primary mt-8"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li
                  key={`${item.slug}-${item.variant}`}
                  className="flex gap-4 py-6 first:pt-0 last:pb-0"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={onClose}
                    className="relative h-28 w-22 shrink-0 overflow-hidden bg-cream"
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt || item.name}
                      fill
                      sizes="88px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={onClose}
                          className="font-serif text-base uppercase leading-snug tracking-[0.03em] text-ink transition-colors hover:text-champagne-dark"
                        >
                          {item.name}
                        </Link>
                        <p className="shrink-0 font-serif text-base text-ink">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                      <p className="mt-1 text-[0.7rem] text-muted-dark">
                        {item.material} · {item.variant}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center border border-line">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() =>
                            onUpdateQuantity(
                              item.slug,
                              item.variant,
                              item.quantity - 1,
                            )
                          }
                          className="inline-flex h-8 w-8 items-center justify-center text-xs text-ink transition-colors hover:bg-cream"
                        >
                          −
                        </button>
                        <span
                          aria-live="polite"
                          className="inline-flex min-w-8 items-center justify-center px-2 text-xs text-ink"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() =>
                            onUpdateQuantity(
                              item.slug,
                              item.variant,
                              item.quantity + 1,
                            )
                          }
                          className="inline-flex h-8 w-8 items-center justify-center text-xs text-ink transition-colors hover:bg-cream"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.slug, item.variant)}
                        className="text-[0.6rem] uppercase tracking-[0.16em] text-muted-dark underline decoration-line underline-offset-4 transition-colors hover:text-ink"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer / Subtotal & Checkout */}
        {items.length > 0 ? (
          <div className="border-t border-line bg-cream/55 px-6 py-6 sm:px-8">
            <div className="flex items-baseline justify-between">
              <span className="text-[0.65rem] uppercase tracking-[0.18em] text-muted-dark">
                Subtotal
              </span>
              <span className="font-serif text-2xl text-ink">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mt-2 text-[0.68rem] text-muted-dark">
              Complimentary insured shipping and signature keepsake packaging.
            </p>

            {checkoutConfirmed ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex items-start gap-3 border border-champagne/60 bg-ivory p-4 text-ink"
              >
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                <div>
                  <p className="text-xs font-medium leading-5 text-ink">
                    Order preview confirmed — thank you for experiencing GOLDORA
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 text-[0.6rem] uppercase tracking-[0.16em] text-champagne-dark underline underline-offset-4 hover:text-ink"
                  >
                    Continue exploring
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setCheckoutConfirmed(true)}
                className="btn btn-primary mt-5 w-full"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ) : null}
      </aside>
    </div>
  );
}
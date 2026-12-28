"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, CheckIcon, CloseIcon } from "./Icons";
import useDrawer from "@/hooks/useDrawer";
import { formatNumber, formatPrice, formatVariant } from "@/lib/format";

export default function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
}) {
  const closeButtonRef = useRef(null);
  const panelRef = useRef(null);
  const [checkoutConfirmed, setCheckoutConfirmed] = useState(false);

  useDrawer({
    open,
    onClose,
    panelRef,
    initialFocusRef: closeButtonRef,
  });

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70]">
      {/* Dimmed Backdrop */}
      <button
        type="button"
        tabIndex={-1}
        aria-label="بستن پس‌زمینه سبد خرید"
        className="absolute inset-0 bg-ink/35 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      {/* Slide-Over Panel */}
      <aside
        id="cart-drawer"
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="absolute inset-y-0 end-0 flex w-full max-w-md flex-col bg-ivory text-ink shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-6 py-5 sm:px-8">
          <div>
            <p className="eyebrow text-champagne-dark">انتخاب شما</p>
            <h2
              id="cart-drawer-title"
              className="mt-1 font-serif text-ink section-title"
            >
              سبد خرید{" "}
              <span className="text-base text-muted-dark">({formatNumber(itemCount)})</span>
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="بستن سبد خرید"
            onClick={onClose}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-ink transition-opacity hover:opacity-65"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-serif text-ink section-title">سبد خرید شما خالی است.</p>
              <p className="mt-3 max-w-xs text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                از مجموعه بازدید کنید تا زیور طلای ظریفی برای لحظات روزمره خود بیابید.
              </p>
              <Link
                href="/collection"
                onClick={onClose}
                className="btn btn-primary mt-8"
              >
                <span>دیدن مجموعه</span>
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
                    className="relative h-28 w-[88px] shrink-0 overflow-hidden bg-cream"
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
                      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={onClose}
                          className="inline-flex min-h-11 min-w-0 items-center break-words font-serif text-base leading-[1.5] text-ink transition-colors hover:text-champagne-dark"
                        >
                          {item.name}
                        </Link>
                        <p className="shrink-0 font-serif text-base text-ink">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                      <p className="mt-1 text-[14px] text-muted-dark">
                        {item.material} · {formatVariant(item.variant)}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-line">
                        <button
                          type="button"
                          aria-label={`کاهش تعداد ${item.name}`}
                          onClick={() =>
                            onUpdateQuantity(
                              item.slug,
                              item.variant,
                              item.quantity - 1,
                            )
                          }
                          className="inline-flex h-11 w-11 items-center justify-center text-[14px] text-ink transition-colors hover:bg-cream"
                        >
                          −
                        </button>
                        <span
                          aria-live="polite"
                          className="inline-flex h-11 min-w-11 items-center justify-center px-2 text-[14px] text-ink"
                        >
                          {formatNumber(item.quantity)}
                        </span>
                        <button
                          type="button"
                          aria-label={`افزایش تعداد ${item.name}`}
                          onClick={() =>
                            onUpdateQuantity(
                              item.slug,
                              item.variant,
                              item.quantity + 1,
                            )
                          }
                          className="inline-flex h-11 w-11 items-center justify-center text-[14px] text-ink transition-colors hover:bg-cream"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.slug, item.variant)}
                        className="inline-flex min-h-11 items-center text-[14px] text-muted-dark underline decoration-line underline-offset-4 transition-colors hover:text-ink"
                      >
                        حذف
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
              <span className="text-[14px] text-muted-dark">
                جمع کل
              </span>
              <span className="font-serif text-2xl text-ink">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mt-2 text-[14px] text-muted-dark">
              ارسال بیمه‌شده و بسته‌بندی یادبود GOLDORA به‌صورت رایگان.
            </p>

            {checkoutConfirmed ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex items-start gap-3 border border-champagne/60 bg-ivory p-4 text-ink"
              >
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                <div>
                  <p className="text-[14px] font-medium leading-5 text-ink">
                    پیش‌نمایش سفارش — از تجربه GOLDORA سپاسگزاریم
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 inline-flex min-h-11 items-center text-[14px] text-champagne-dark underline underline-offset-4 hover:text-ink"
                  >
                    ادامه کاوش
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setCheckoutConfirmed(true)}
                className="btn btn-primary mt-5 w-full"
              >
                <span>ادامه و پرداخت</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ) : null}
      </aside>
    </div>
  );
}
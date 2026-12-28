"use client";

import Link from "next/link";
import { useRef } from "react";
import { isCurrentPath } from "@/lib/navigation";
import useDrawer from "@/hooks/useDrawer";
import { ArrowRight, CloseIcon } from "./Icons";

export default function MobileMenu({
  open,
  onClose,
  currentPath,
  currentProduct,
  navigation,
  categoryLinks,
}) {
  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);

  useDrawer({
    open,
    onClose,
    panelRef,
    initialFocusRef: closeButtonRef,
  });

  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <button
        type="button"
        tabIndex={-1}
        aria-label="بستن پس‌زمینه منو"
        className="absolute inset-0 bg-ink/35 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div
        id="mobile-drawer"
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="ناوبری موبایل"
        className="absolute inset-y-0 end-0 flex w-full max-w-sm flex-col justify-between overflow-y-auto overscroll-contain bg-ivory px-7 py-6 text-ink shadow-2xl"
      >
        <div>
          <div className="flex items-center justify-between border-b border-line pb-5">
            <span className="font-serif text-lg text-ink">
              <span dir="ltr">GOLDORA</span>
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="بستن منو"
              onClick={onClose}
              className="inline-flex h-11 w-11 items-center justify-center text-ink transition-opacity hover:opacity-65"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="پیوندهای موبایل" className="mt-6 flex flex-col">
            {navigation.map((item) => {
              const current = isCurrentPath(currentPath, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  aria-current={current ? "page" : undefined}
                  className={`flex min-h-11 items-center border-b border-line/70 py-3 text-[15px] font-medium transition-colors hover:text-champagne-dark whitespace-nowrap ${
                    current ? "text-champagne-dark" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8">
            <p className="eyebrow text-muted-dark">دسته‌بندی‌ها</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-4">
              {categoryLinks.map((cat) => {
                const current =
                  cat.href === `/collection/${currentProduct?.category}` ||
                  isCurrentPath(currentPath, cat.href);
                return (
                  <li key={cat.href}>
                    <Link
                      href={cat.href}
                      onClick={onClose}
                      aria-current={current ? "page" : undefined}
                      className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-[14px] transition-colors hover:text-champagne-dark ${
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
            onClick={onClose}
            className="btn btn-primary w-full"
          >
            <span>استودیوی هدیه</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

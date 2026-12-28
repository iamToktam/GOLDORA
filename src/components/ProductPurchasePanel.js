"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckIcon } from "./Icons";
import { formatVariant } from "@/lib/format";

const CART_STORAGE_KEY = "goldora_cart_v1";

function getVariantsForCategory(category) {
  switch (category) {
    case "rings":
      return {
        label: "سایز انگشتر",
        options: ["Size 5", "Size 6", "Size 7", "Size 8", "Size 9"],
      };
    case "necklaces":
      return {
        label: "طول زنجیر",
        options: ["40 cm", "42 cm", "45 cm"],
      };
    case "bracelets":
      return {
        label: "اندازه",
        options: ["Standard", "Adjustable"],
      };
    case "earrings":
    default:
      return {
        label: "اندازه",
        options: ["Standard", "Adjustable"],
      };
  }
}

export default function ProductPurchasePanel({
  product,
  customizationHref,
  customizationLabel,
}) {
  const { label: variantLabel, options: variantOptions } =
    getVariantsForCategory(product.category);
  const [selectedVariant, setSelectedVariant] = useState(variantOptions[0]);
  const [justAdded, setJustAdded] = useState(false);
  const [openAccordion, setOpenAccordion] = useState("details");
  const accordionBaseId = `product-${product.slug}-accordion`;

  function handleAddToBag() {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      const current = raw ? JSON.parse(raw) : [];
      const items = Array.isArray(current) ? [...current] : [];

      const existingIndex = items.findIndex(
        (item) =>
          item.slug === product.slug && item.variant === selectedVariant,
      );

      if (existingIndex >= 0) {
        items[existingIndex] = {
          ...items[existingIndex],
          quantity: items[existingIndex].quantity + 1,
        };
      } else {
        items.push({
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.image,
          imageAlt: product.imageAlt,
          material: product.material,
          variant: selectedVariant,
          quantity: 1,
        });
      }

      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      window.dispatchEvent(new Event("goldora:cart-updated"));
      window.dispatchEvent(new Event("goldora:open-cart"));
    } catch {
      // Ignore storage errors in restricted environments
    }

    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  }

  function toggleAccordion(key) {
    setOpenAccordion((prev) => (prev === key ? null : key));
  }

  const accordions = [
    {
      key: "details",
      title: "جزئیات محصول",
      content: (
        <dl className="space-y-2.5 text-[15px] sm:text-base leading-[1.9]">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-dark">
              جنس
            </dt>
            <dd className="text-end text-ink">{product.material}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-dark">
              نوع پرداخت
            </dt>
            <dd className="text-end text-ink">{product.finish}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-dark">
              ابعاد
            </dt>
            <dd className="text-end text-ink">{product.dimensions}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-dark">
              سنگ‌ها
            </dt>
            <dd className="text-end text-ink">{product.stones}</dd>
          </div>
        </dl>
      ),
    },
    {
      key: "care",
      title: "نگهداری و عیار",
      content: (
        <p className="text-muted-dark text-[15px] sm:text-base leading-[1.9]">
          از طلای زرد توپر ۱۸ عیار ساخته شده است؛ گرمایی ماندگار برای استفاده روزمره. هر قطعه را جداگانه در کیسه نرم نگه دارید، دور از عطر و لوسیون، و با پارچه بدون پرز به‌آرامی صیقل دهید.
        </p>
      ),
    },
    {
      key: "shipping",
      title: "ارسال و بسته‌بندی",
      content: (
        <p className="text-muted-dark text-[15px] sm:text-base leading-[1.9]">
          در جعبه یادبود GOLDORA ارائه می‌شود، با ارسال بیمه‌شده رایگان و بازگرداندن قطعات استفاده‌نشده تا ۳۰ روز. یادداشت هدیه و حکاکی سفارشی درب نیز در استودیوی هدیه در دسترس است.
        </p>
      ),
    },
  ];

  return (
    <div className="mt-8">
      {/* Variant Selector */}
      <fieldset>
        <div className="flex items-center justify-between">
          <legend className="text-[14px] font-medium text-muted-dark">
            {variantLabel}
          </legend>
          <span className="text-[14px] text-ink">{formatVariant(selectedVariant)}</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2.5">
          {variantOptions.map((option) => {
            const isSelected = selectedVariant === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedVariant(option)}
                className={`min-h-11 border px-4 py-2 text-[14px] transition-colors ${
 isSelected
 ? "border-champagne bg-champagne/10 text-ink"
 : "border-line bg-transparent text-muted-dark hover:border-champagne/60 hover:text-ink"
 }`}
              >
                {formatVariant(option)}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Primary & Secondary Pill Actions */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleAddToBag}
          className="btn btn-primary flex-1"
        >
          {justAdded ? (
            <>
              <CheckIcon className="h-3.5 w-3.5" />
              <span>به سبد خرید اضافه شد</span>
            </>
          ) : (
            <>
              <span>افزودن به سبد خرید</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>

        <Link href={customizationHref} className="btn btn-secondary flex-1">
          <span>{customizationLabel}</span>
        </Link>
      </div>

      <div className="mt-4">
        <Link
          href="/customize/gift"
          className="inline-flex min-h-11 items-center gap-2 text-[14px] text-champagne-dark underline decoration-champagne/50 underline-offset-4 transition-colors hover:text-ink"
        >
          <span>این قطعه را به‌صورت هدیه بسته‌بندی کنید</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {/* Expandable Accordions */}
      <div className="mt-10 divide-y divide-line border-y border-line">
        {accordions.map((section) => {
          const isOpen = openAccordion === section.key;
          return (
            <div key={section.key}>
              <button
                id={`${accordionBaseId}-${section.key}-button`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${accordionBaseId}-${section.key}-content`}
                onClick={() => toggleAccordion(section.key)}
                className="flex min-h-13 w-full items-center justify-between py-4 text-start"
              >
                <span className="text-[14px] font-medium text-ink">
                  {section.title}
                </span>
                <span
                  aria-hidden="true"
                  className="font-serif text-lg leading-none text-muted-dark"
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen ? (
                <div
                  id={`${accordionBaseId}-${section.key}-content`}
                  role="region"
                  aria-labelledby={`${accordionBaseId}-${section.key}-button`}
                  className="pb-5"
                >
                  {section.content}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
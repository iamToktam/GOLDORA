"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckIcon } from "./Icons";

const CART_STORAGE_KEY = "goldora_cart_v1";

function getVariantsForCategory(category) {
  switch (category) {
    case "rings":
      return {
        label: "Ring Size",
        options: ["Size 5", "Size 6", "Size 7", "Size 8", "Size 9"],
      };
    case "necklaces":
      return {
        label: "Chain Length",
        options: ["40 cm", "42 cm", "45 cm"],
      };
    case "bracelets":
      return {
        label: "Fit",
        options: ["Standard", "Adjustable"],
      };
    case "earrings":
    default:
      return {
        label: "Fit",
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
      title: "Product Details",
      content: (
        <dl className="space-y-2.5 text-xs leading-6">
          <div className="flex justify-between gap-4">
            <dt className="uppercase tracking-[0.14em] text-muted-dark">
              Material
            </dt>
            <dd className="text-right text-ink">{product.material}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="uppercase tracking-[0.14em] text-muted-dark">
              Finish
            </dt>
            <dd className="text-right text-ink">{product.finish}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="uppercase tracking-[0.14em] text-muted-dark">
              Dimensions
            </dt>
            <dd className="text-right text-ink">{product.dimensions}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="uppercase tracking-[0.14em] text-muted-dark">
              Stones
            </dt>
            <dd className="text-right text-ink">{product.stones}</dd>
          </div>
        </dl>
      ),
    },
    {
      key: "care",
      title: "Care & Purity",
      content: (
        <p className="text-xs leading-6 text-muted-dark">
          Crafted in solid 18k yellow gold for lasting warmth and everyday wear.
          Store each piece individually in its soft pouch away from perfumes and
          lotions, and polish gently with a lint-free cloth to preserve its
          luster.
        </p>
      ),
    },
    {
      key: "shipping",
      title: "Shipping & Packaging",
      content: (
        <p className="text-xs leading-6 text-muted-dark">
          Presented in a signature GOLDORA keepsake box with complimentary
          insured delivery and 30-day returns on unworn pieces. Gift notes and
          custom lid engraving are available in our Gift Studio.
        </p>
      ),
    },
  ];

  return (
    <div className="mt-8">
      {/* Variant Selector */}
      <fieldset>
        <div className="flex items-center justify-between">
          <legend className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-dark">
            {variantLabel}
          </legend>
          <span className="text-xs text-ink">{selectedVariant}</span>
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
                className={`min-h-11 border px-4 py-2 text-xs transition-colors ${
                  isSelected
                    ? "border-champagne bg-champagne/10 text-ink"
                    : "border-line bg-transparent text-muted-dark hover:border-champagne/60 hover:text-ink"
                }`}
              >
                {option}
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
              <span>Added to Bag</span>
            </>
          ) : (
            <>
              <span>Add to Bag</span>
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
          className="inline-flex min-h-11 items-center gap-2 text-[0.64rem] uppercase tracking-[0.18em] text-champagne-dark underline decoration-champagne/50 underline-offset-4 transition-colors hover:text-ink"
        >
          <span>Package this piece as a gift</span>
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
                className="flex min-h-13 w-full items-center justify-between py-4 text-left"
              >
                <span className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ink">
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
"use client";

import Link from "next/link";
import { useId, useState } from "react";
import {
  ArrowRight,
  ChevronDownIcon,
  SearchIcon,
} from "@/components/Icons";

const categories = [
  { id: "all", label: "All" },
  { id: "craft", label: "18k Gold" },
  { id: "atelier", label: "Bespoke" },
  { id: "shipping", label: "Shipping" },
  { id: "care", label: "Care" },
];

const faqGroups = [
  {
    id: "craft",
    title: "18k Gold & Craftsmanship",
    items: [
      {
        question: "Are all GOLDORA pieces crafted from solid 18k gold?",
        answer:
          "Yes. Every GOLDORA piece is forged from solid recycled 18k yellow gold—never vermeil, plated, or hollow—so it retains its warm radiance through daily wear and water exposure.",
      },
      {
        question: "Are your gemstones ethically sourced?",
        answer:
          "All natural emeralds, pearls, and diamonds are sourced from certified, conflict-free partners with full provenance documentation available upon request.",
      },
    ],
  },
  {
    id: "atelier",
    title: "Bespoke Atelier & Sizing",
    items: [
      {
        question:
          "How long does bespoke engraving or Bracelet Designer creation take?",
        answer:
          "Custom-engraved name necklaces and bespoke bracelets are handcrafted to order in 7 to 10 business days before insured courier dispatch.",
      },
      {
        question: "Can I request a custom chain length or ring half-size?",
        answer:
          "Yes. Note your preferred millimeter length or quarter/half ring size in the Atelier notes at checkout, or reach out to our concierge prior to ordering.",
      },
    ],
  },
  {
    id: "shipping",
    title: "Shipping, Packaging & Returns",
    items: [
      {
        question: "Is my order insured during transit?",
        answer:
          "Every shipment is fully insured from our atelier to your doorstep and requires a signature upon delivery.",
      },
      {
        question: "What is your return and exchange policy?",
        answer:
          "Unworn collection pieces in their original linen presentation box may be returned or exchanged within 30 days. Custom-engraved bespoke pieces are final sale.",
      },
    ],
  },
  {
    id: "care",
    title: "Jewelry Care & Lifetime Service",
    items: [
      {
        question: "How should I clean and store my 18k gold jewelry?",
        answer:
          "Gently soak in warm water with a drop of mild soap, rinse, and pat dry with the soft microfiber cloth included in your GOLDORA box. Store each piece separately in its suede pouch.",
      },
    ],
  },
];

function FaqItem({ item, initiallyOpen = false }) {
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  const answerId = useId();

  return (
    <details
      className="group border-b border-line py-5"
      open={isOpen}
      onToggle={(event) => setIsOpen(event.currentTarget.open)}
    >
      <summary
        aria-controls={answerId}
        className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base text-ink transition-colors hover:text-champagne-dark [&::-webkit-details-marker]:hidden"
      >
        <span>{item.question}</span>
        <ChevronDownIcon className="h-4 w-4 shrink-0 text-champagne-dark transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <div id={answerId} className="pr-8 pt-4">
        <p className="text-sm leading-7 text-muted-dark">{item.answer}</p>
      </div>
    </details>
  );
}

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const visibleGroups = faqGroups
    .filter(
      (group) => activeCategory === "all" || group.id === activeCategory,
    )
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        `${item.question} ${item.answer}`
          .toLowerCase()
          .includes(normalizedQuery),
      ),
    }))
    .filter((group) => group.items.length > 0);
  const visibleCount = visibleGroups.reduce(
    (total, group) => total + group.items.length,
    0,
  );

  return (
    <main className="bg-ivory">
      <section className="border-b border-line bg-travertine">
        <div className="shell py-20 text-center sm:py-24 lg:py-28">
          <p className="eyebrow text-champagne-dark">Client Care · Answers</p>
          <h1 className="mt-6 font-serif text-5xl uppercase leading-[0.95] tracking-[-0.035em] text-ink sm:text-7xl lg:text-[6.5rem]">
            Frequently Asked
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-dark sm:text-lg">
            Everything you need to know about our solid 18k gold, bespoke
            atelier timelines, insured delivery, and lifetime care.
          </p>
        </div>
      </section>

      <section className="shell py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-center md:justify-between">
            <div className="w-full md:max-w-sm">
              <label htmlFor="faq-search" className="sr-only">
                Search questions
              </label>
              <div className="relative flex items-center">
                <SearchIcon className="pointer-events-none absolute left-4 h-4 w-4 text-muted-dark" />
                <input
                  id="faq-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search questions..."
                  aria-controls="faq-results"
                  className="min-h-12 w-full rounded border border-line bg-ivory py-3 pl-11 pr-4 text-sm text-ink placeholder:text-muted-dark focus:border-champagne-dark focus:outline-none focus:ring-1 focus:ring-champagne-dark"
                />
              </div>
            </div>

            <div
              role="group"
              aria-label="FAQ categories"
              className="flex flex-wrap items-center gap-2"
            >
              {categories.map((category) => {
                const active = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    data-category={category.id}
                    aria-pressed={active}
                    aria-controls="faq-results"
                    onClick={() => setActiveCategory(category.id)}
                    className={`inline-flex min-h-11 items-center justify-center rounded-full px-4 py-2 text-[0.65rem] font-medium uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? "bg-ink text-ivory"
                        : "bg-cream/50 text-muted-dark hover:text-ink"
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-5 text-xs text-muted-dark" aria-live="polite">
            {visibleCount} {visibleCount === 1 ? "question" : "questions"}
          </p>

          <div id="faq-results" className="mt-8 flex flex-col gap-12">
            {visibleGroups.length > 0 ? (
              visibleGroups.map((group, groupIndex) => (
                <section
                  key={group.id}
                  id={`faq-${group.id}`}
                  data-section-category={group.id}
                  aria-labelledby={`faq-group-${group.id}`}
                >
                  <h2
                    id={`faq-group-${group.id}`}
                    className="mb-4 font-serif text-2xl uppercase text-champagne-dark"
                  >
                    {group.title}
                  </h2>
                  <div className="border-t border-line">
                    {group.items.map((item, itemIndex) => (
                      <FaqItem
                        key={item.question}
                        item={item}
                        initiallyOpen={groupIndex === 0 && itemIndex === 0}
                      />
                    ))}
                  </div>
                </section>
              ))
            ) : (
              <p
                role="status"
                className="rounded-lg border border-line bg-cream/40 p-8 text-center text-sm text-muted-dark"
              >
                No questions match your search. Try another keyword or category.
              </p>
            )}
          </div>

          <div className="mt-16 flex flex-col gap-6 rounded-lg border border-line bg-cream/40 p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow text-champagne-dark">
                Personal Assistance
              </p>
              <h2 className="mt-3 font-serif text-2xl uppercase text-ink">
                Still have a question?
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-dark">
                Our jewelry specialists are happy to assist with sizing,
                gifting, or bespoke commissions.
              </p>
            </div>
            <Link
              href="/contact"
              className="btn btn-primary shrink-0"
            >
              <span>Contact concierge</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

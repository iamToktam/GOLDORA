"use client";

import Link from "next/link";
import { useId, useState } from "react";
import {
  ArrowRight,
  ChevronDownIcon,
  SearchIcon,
} from "@/components/Icons";
import SantaSleighDivider from "@/components/SantaSleighDivider";
import { formatNumber } from "@/lib/format";

const categories = [
  { id: "all", label: "همه" },
  { id: "craft", label: "طلای ۱۸ عیار" },
  { id: "atelier", label: "سفارش اختصاصی" },
  { id: "shipping", label: "ارسال" },
  { id: "care", label: "نگهداری" },
];

const faqGroups = [
  {
    id: "craft",
    title: "طلای ۱۸ عیار و هنر ساخت",
    items: [
      {
        question: "آیا همه قطعات GOLDORA از طلای توپر ۱۸ عیار ساخته شده‌اند؟",
        answer:
          "بله. هر قطعه GOLDORA از طلای زرد بازیافتی توپر ۱۸ عیار ساخته می‌شود—هرگز ورمی، آبکاری یا توخالی نیست—بنابراین گرمای خود را در استفاده روزمره و تماس با آب حفظ می‌کند.",
      },
      {
        question: "آیا سنگ‌های شما از منابع اخلاقی تأمین می‌شوند؟",
        answer:
          "همه زمردها، مرواریدها و الماس‌های طبیعی از شرکای گواهی‌شده و بدون تعارض تأمین می‌شوند و مدارک کامل منشأ در صورت درخواست در دسترس است.",
      },
    ],
  },
  {
    id: "atelier",
    title: "آتلیه اختصاصی و سایزبندی",
    items: [
      {
        question:
          "حکاکی اختصاصی یا ساخت با طراح دستبند چه مدت طول می‌کشد؟",
        answer:
          "گردنبندهای اسمی حکاکی‌شده و دستبندهای اختصاصی در ۷ تا ۱۰ روز کاری به‌صورت دستی ساخته و سپس با پیک بیمه‌شده ارسال می‌شوند.",
      },
      {
        question: "می‌توانم طول زنجیر یا نیم‌سایز انگشتر سفارشی بخواهم؟",
        answer:
          "بله. طول میلی‌متری یا ربع/نیم‌سایز انگشتر موردنظر را در یادداشت‌های آتلیه هنگام پرداخت بنویسید یا پیش از سفارش با پشتیبانی تماس بگیرید.",
      },
    ],
  },
  {
    id: "shipping",
    title: "ارسال، بسته‌بندی و بازگرداندن",
    items: [
      {
        question: "آیا سفارش من در مسیر بیمه است؟",
        answer:
          "هر ارسال از آتلیه تا درب منزل کاملاً بیمه است و هنگام تحویل امضا لازم دارد.",
      },
      {
        question: "سیاست بازگرداندن و تعویض چیست؟",
        answer:
          "قطعات مجموعه استفاده‌نشده در جعبه کتان اصلی تا ۳۰ روز قابل بازگرداندن یا تعویض‌اند. قطعات سفارش اختصاصی حکاکی‌شده فروش نهایی‌اند.",
      },
    ],
  },
  {
    id: "care",
    title: "نگهداری زیور و خدمات مادام‌العمر",
    items: [
      {
        question: "زیور طلای ۱۸ عیار را چگونه تمیز و نگهداری کنم؟",
        answer:
          "به‌آرامی در آب گرم با یک قطره صابون ملایم بخیسانید، بشویید و با پارچه میکروفیبر نرم و بدون پرز خشک کنید. هر قطعه را جداگانه در کیسه سوئد نگه دارید.",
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
      <div id={answerId} className="pe-8 pt-4">
        <p className="text-muted-dark text-[15px] sm:text-base leading-[1.9]">{item.answer}</p>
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
      <section className="bg-travertine">
        <div className="shell py-20 text-center sm:py-24 lg:py-28">
          <p className="eyebrow text-champagne-dark">خدمات مشتریان · پاسخ‌ها</p>
          <h1 className="mt-6 font-serif text-ink hero-title">
            پرسش‌های متداول
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-muted-dark text-[15px] sm:text-base leading-[1.9]">
            هر آنچه باید درباره طلای توپر ۱۸ عیار، زمان ساخت اختصاصی آتلیه، ارسال بیمه‌شده و نگهداری مادام‌العمر بدانید.
          </p>
        </div>
        <SantaSleighDivider />
      </section>

      <section className="shell py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-center md:justify-between">
            <div className="w-full md:max-w-sm">
              <label htmlFor="faq-search" className="sr-only">
                جست‌وجوی پرسش‌ها
              </label>
              <div className="relative flex items-center">
                <SearchIcon className="pointer-events-none absolute start-4 h-4 w-4 text-muted-dark" />
                <input
                  id="faq-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="جست‌وجوی پرسش‌ها..."
                  aria-controls="faq-results"
                  className="min-h-12 w-full rounded border border-line bg-ivory py-3 ps-11 pe-4 text-sm text-ink placeholder:text-muted-dark focus:border-champagne-dark focus:outline-none focus:ring-1 focus:ring-champagne-dark"
                />
              </div>
            </div>

            <div
              role="group"
              aria-label="دسته‌بندی پرسش‌ها"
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
                    className={`inline-flex min-h-11 items-center justify-center rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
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

          <p className="mt-5 text-[14px] text-muted-dark" aria-live="polite">
            {formatNumber(visibleCount)} {visibleCount === 1 ? "پرسش" : "پرسش‌ها"}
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
                    className="mb-4 font-serif text-champagne-dark section-title"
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
                هیچ پرسشی با جست‌وجوی شما مطابقت ندارد. کلیدواژه یا دسته دیگری را امتحان کنید.
              </p>
            )}
          </div>

          <div className="mt-16 flex flex-col gap-6 rounded-lg border border-line bg-cream/40 p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow text-champagne-dark">
                پشتیبانی شخصی
              </p>
              <h2 className="mt-3 font-serif text-ink section-title">
                هنوز پرسشی دارید؟
              </h2>
              <p className="mt-2 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                متخصصان زیور ما برای سایزبندی، هدیه یا سفارش اختصاصی آماده کمک هستند.
              </p>
            </div>
            <Link
              href="/contact"
              className="btn btn-primary shrink-0"
            >
              <span>تماس با پشتیبانی</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

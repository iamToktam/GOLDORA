"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isCurrentPath, normalizePath } from "@/lib/navigation";
import { ArrowUpRight } from "./Icons";
import FooterNewsletter from "./FooterNewsletter";

const footerSections = [
  {
    title: "کشف",
    links: [
      { href: "/collection", label: "مجموعه" },
      { href: "/collection/necklaces", label: "گردنبندها" },
      { href: "/collection/rings", label: "انگشترها" },
      { href: "/collection/earrings", label: "گوشواره‌ها" },
      { href: "/collection/bracelets", label: "دستبندها" },
    ],
  },
  {
    title: "آتلیه سفارش اختصاصی",
    links: [
      { href: "/customize", label: "آتلیه سفارش اختصاصی" },
      { href: "/customize/bracelet", label: "طراح دستبند" },
      { href: "/customize/name-necklace", label: "گردنبندهای اسمی" },
      { href: "/customize/gift", label: "استودیوی هدیه" },
    ],
  },
  {
    title: "درباره GOLDORA",
    links: [
      { href: "/our-story", label: "داستان ما" },
      {
        href: "/journal/choosing-gold-jewelry-as-a-gift",
        label: "مجله",
      },
      {
        href: "/journal/choosing-gold-jewelry-as-a-gift#gold-guide",
        label: "راهنمای طلا",
      },
      {
        href: "/journal/choosing-gold-jewelry-as-a-gift#care",
        label: "نگهداری زیورآلات",
      },
    ],
  },
  {
    title: "خدمات مشتریان",
    links: [
      { href: "/contact", label: "تماس با ما" },
      { href: "/faq", label: "پرسش‌های متداول" },
      { href: "/account", label: "حساب من" },
    ],
  },
];

export default function Footer() {
  const pathname = usePathname();
  const currentPath = normalizePath(pathname);

  return (
    <footer className="w-full bg-cream text-ink">
      <div className="shell pb-7 pt-9 sm:pt-12 lg:pb-9 lg:pt-14">
        <div className="lg:grid lg:grid-cols-12 lg:gap-10 lg:pb-12">
          <div className="pb-7 text-center lg:col-span-4 lg:pb-0 lg:pe-6 lg:text-start">
            <Link
              href="/"
              aria-label="خانه GOLDORA"
              aria-current={currentPath === "/" ? "page" : undefined}
              className="inline-flex min-h-11 items-center font-sans text-[28px] font-normal leading-none text-champagne-dark transition-opacity hover:opacity-75 sm:text-[30px]"
            >
              <span dir="ltr">GOLDORA</span>
            </Link>
            <div className="mt-4 space-y-1.5 text-sm leading-relaxed text-muted-dark">
              <p>زیورآلات، شخصی‌سازی‌شده.</p>
              <p>قطعات ماندگار. جزئیات با معنا.</p>
            </div>
            <address className="mt-5 text-xs leading-5 text-muted-dark not-italic">
              <p>
                ۴۱۸ مرسر استریت، واحد ۳ب
                <br />
                نیویورک، ایالت نیویورک ۱۰۰۱۳
              </p>
              <div className="mt-2 flex flex-col items-center lg:items-start">
                <a
                  href="mailto:concierge@goldora-atelier.com"
                  className="inline-flex min-h-11 items-center break-words transition-colors hover:text-champagne-dark"
                >
                  <span dir="ltr">concierge@goldora-atelier.com</span>
                </a>
                <a
                  href="tel:+12125550184"
                  className="inline-flex min-h-11 items-center tabular-nums transition-colors hover:text-champagne-dark"
                >
                  <span dir="ltr">+1 (212) 555-0184</span>
                </a>
              </div>
            </address>
          </div>

          <hr className="mb-7 border-0 border-t border-line lg:hidden" />

          <nav
            aria-label="ناوبری پاصفحه"
            className="grid grid-cols-2 gap-x-8 gap-y-8 py-7 lg:col-span-8 lg:grid-cols-2 lg:py-0 xl:grid-cols-4"
          >
            {footerSections.map((section) => (
              <div key={section.title}>
                <h2 className="mb-2 font-sans text-[13px] font-semibold text-champagne-dark">
                  {section.title}
                </h2>
                <ul className="text-[14px] leading-[1.5] text-ink sm:text-[15px] lg:text-[14px]">
                  {section.links.map((link) => {
                    const hasAnchor = link.href.includes("#");
                    const current =
                      !hasAnchor && isCurrentPath(currentPath, link.href);
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          aria-current={current ? "page" : undefined}
                          className={`inline-flex min-h-11 items-center transition-colors hover:text-champagne-dark ${
 current ? "text-champagne-dark" : "text-ink"
 }`}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <hr className="border-0 border-t border-line" />

        <div className="py-7 text-center lg:flex lg:items-center lg:justify-between lg:gap-12 lg:py-10 lg:text-start">
          <div className="mx-auto max-w-md lg:mx-0">
            <h2 className="font-sans text-sm font-semibold text-champagne-dark">
              نامه GOLDORA
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-dark">
              کلکسیون‌های تازه، داستان‌ها و الهام را کشف کنید.
            </p>
          </div>
          <FooterNewsletter />
        </div>

        <hr className="border-0 border-t border-line" />

        <div className="flex flex-col gap-3 pt-6 text-center text-[13px] leading-relaxed text-muted-dark sm:flex-row sm:items-center sm:justify-between sm:text-start">
          <span>© ۲۰۲۶ <span dir="ltr">GOLDORA</span></span>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center justify-center gap-2 transition-colors hover:text-champagne-dark sm:justify-start"
          >
            <span>بازگشت به بالا</span>
            <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" />
          </a>
        </div>
      </div>
    </footer>
  );
}

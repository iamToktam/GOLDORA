import Link from "next/link";
import { ArrowLeft } from "@/components/Icons";
import SantaSleighDivider from "@/components/SantaSleighDivider";

export default function DesignerShell({ eyebrow, title, description, children }) {
  return (
    <main className="bg-ivory">
      <div className="shell pt-8 sm:pt-12 lg:pt-16">
        <div className="flex flex-col gap-4 border-b border-line pb-7 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/customize"
            className="inline-flex min-h-11 w-fit items-center gap-2 text-[14px] text-muted-dark transition-colors hover:text-champagne-dark"
          >
            <ArrowLeft className="h-4 w-4" /> بازگشت به آتلیه
          </Link>
          <span className="w-fit border border-line px-3 py-2 text-[14px] text-champagne-dark">پیش‌نمایش تعاملی دوبعدی · فقط نمایشی</span>
        </div>
        <div className="mt-10 max-w-4xl pb-10 sm:mt-12">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
            <p className="eyebrow text-champagne-dark">{eyebrow}</p>
          </div>
          <h1 className="mt-6 text-ink hero-title">{title}</h1>
          <p className="mt-6 max-w-2xl text-muted-dark text-[15px] sm:text-base leading-[1.9]">{description}</p>
        </div>
      </div>
      <SantaSleighDivider />
      <div className="shell pb-8 sm:pb-12 lg:pb-16">
        {children}
      </div>
    </main>
  );
}

import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import SantaSleighDivider from "@/components/SantaSleighDivider";
import FaqExplorer from "@/components/FaqExplorer";

export default function FaqPage() {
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
          <FaqExplorer />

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

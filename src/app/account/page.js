import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckIcon } from "@/components/Icons";
import SantaSleighDivider from "@/components/SantaSleighDivider";
import AccountPanel from "@/components/AccountPanel";

export default function AccountPage() {
  return (
    <main className="bg-ivory">
      <div className="shell py-8 sm:py-12 lg:py-16">
        <div className="mx-auto mb-6 flex max-w-5xl justify-end">
          <Link
            href="/collection"
            className="inline-flex min-h-11 items-center gap-2 text-[14px] font-medium text-muted-dark transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>بازگشت به مجموعه</span>
          </Link>
        </div>

        <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-lg border border-line bg-cream/40 lg:grid-cols-12">
          <aside className="flex flex-col gap-8 border-b border-line bg-travertine p-8 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-e lg:p-12">
            <div>
              <p className="eyebrow text-champagne-dark">پنل مشتری</p>
              <h1 className="mt-4 max-w-sm font-serif text-ink hero-title">
                آتلیه شخصی شما
              </h1>
              <p className="mt-4 max-w-md text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                لیست علاقه‌مندی‌های ذخیره‌شده را ببینید، سفارش‌های اختصاصی را پیگیری کنید و سایز انگشتر و ترجیحات زنجیر را مدیریت کنید.
              </p>
            </div>

            <figure className="relative aspect-[4/3] overflow-hidden rounded border border-line bg-cream">
              <Image
                src="/images/account-atelier.webp"
                alt="سالن آفتابی GOLDORA با طاق‌های نمایش تراورتن"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </figure>

            <ul className="space-y-3 text-sm leading-6 text-ink">
              {[
                "به‌روزرسانی ساخت آتلیه و پیک",
                "حکاکی‌های سفارشی و یادداشت‌های سایز ذخیره‌شده",
                "دعوت‌های اولویت‌دار برای بازدید خصوصی",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-champagne-dark" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>

          <AccountPanel />
        </div>
      </div>
      <SantaSleighDivider />
    </main>
  );
}

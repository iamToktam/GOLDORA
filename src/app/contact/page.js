import { ArrowRight, MailIcon } from "@/components/Icons";
import SantaSleighDivider from "@/components/SantaSleighDivider";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="bg-ivory">
      <section className="bg-travertine">
        <div className="shell py-20 text-center sm:py-24 lg:py-28">
          <p className="eyebrow text-champagne-dark">
            خدمات مشتریان و پشتیبانی
          </p>
          <h1 className="mt-6 font-serif text-ink hero-title">
            تماس با ما
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-muted-dark text-[15px] sm:text-base leading-[1.9]">
            چه در حال سفارش یک یادبود اختصاصی باشید، چه پیگیری سفارش یا هماهنگی بازدید خصوصی از سالن، متخصصان ما در خدمت شما هستند.
          </p>
        </div>
        <SantaSleighDivider />
      </section>

      <section
        aria-labelledby="contact-form-heading"
        className="shell py-20 sm:py-24 lg:py-28"
      >
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <ContactForm />

          <aside
            aria-label="راه‌های مستقیم تماس"
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <article className="rounded-lg border border-line bg-ivory p-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-serif text-ink section-title">
                  پشتیبانی مشتریان
                </h2>
                <MailIcon className="h-5 w-5 shrink-0 text-champagne-dark" />
              </div>
              <p className="mt-3 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                دوشنبه تا شنبه، ۱۰:۰۰ تا ۱۸:۰۰ به وقت شرق آمریکا
              </p>
              <div className="mt-5 flex flex-col items-start text-ink text-[15px] sm:text-base leading-[1.9]">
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
            </article>

            <article className="rounded-lg border border-line bg-cream/40 p-8">
              <p className="eyebrow text-champagne-dark">با وقت قبلی</p>
              <h2 className="mt-3 font-serif text-ink section-title">
                آتلیه مرسر استریت
              </h2>
              <p className="mt-4 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                ۴۱۸ مرسر استریت، واحد ۳ب
                <br />
                نیویورک، ایالت نیویورک ۱۰۰۱۳
              </p>
              <a
                href="#inquiry"
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-[14px] font-medium text-champagne-dark transition-colors hover:text-ink"
              >
                <span>درخواست بازدید خصوصی</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </article>

            <article className="rounded-lg border border-line bg-ivory p-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-serif text-ink section-title">
                  رسانه و نشریات
                </h2>
                <MailIcon className="h-5 w-5 shrink-0 text-champagne-dark" />
              </div>
              <p className="mt-3 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                برای درخواست کاتالوگ، امانت نمونه و موضوعات رسانه‌ای:
              </p>
              <a
                href="mailto:press@goldora-atelier.com"
                className="mt-4 inline-flex min-h-11 items-center break-words text-sm leading-6 text-ink transition-colors hover:text-champagne-dark"
              >
                <span dir="ltr">press@goldora-atelier.com</span>
              </a>
            </article>
          </aside>
        </div>
      </section>
    </main>
  );
}

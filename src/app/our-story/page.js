import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import SantaSleighDivider from "@/components/SantaSleighDivider";
import { createPageMetadata } from "@/lib/seo";
import { toPersianDigits } from "@/lib/format";

export const metadata = createPageMetadata({
  title: "داستان ما",
  description:
    "داستان GOLDORA را کشف کنید: طلای گرم ۱۸ عیار، تناسبات سنجیده و قطعات ساخته‌شده برای نگه داشتن لحظات معنادار نسل‌ها.",
  path: "/our-story",
  image: "/images/our-story-gifting.webp",
  imageAlt:
    "جعبه‌های هدیه، روبان‌ها و زیور ظریف GOLDORA در نور گرم تراورتن",
});

const pillars = [
  {
    label: "اصالت جنس",
    title: "طلای بازیافتی ۱۸ عیار",
    text: "با طلای توپر بازیافتی گواهی‌شده ۱۸ عیار کار می‌کنیم—هرگز آبکاری یا توخالی نیست—تا هر قطعه گرمای خود را برای نسل‌ها حفظ کند.",
  },
  {
    label: "لمس انسانی",
    title: "تناسب اختصاصی",
    text: "از حروف حکاکی‌شده دستی تا طول زنجیر سفارشی، استادکاران ما هر یادبود را با داستان و سایز دقیق شما متناسب می‌سازند.",
  },
  {
    label: "نگهداری مادام‌العمر",
    title: "خدمت یادبودی",
    text: "تمیزکاری اولتراسونیک رایگان، بررسی قفل و صیقل دوباره باعث می‌شود قطعات GOLDORA کنار شما با گذشت زمان زیباتر شوند.",
  },
];

export default function OurStoryPage() {
  return (
    <main className="bg-ivory">
      <section className="bg-travertine">
        <div className="shell py-20 text-center sm:py-24 lg:py-28">
          <p className="eyebrow text-champagne-dark">
            از ۲۰۱۸ · آتلیه و میراث
          </p>
          <h1 className="mt-6 font-serif text-ink hero-title">
            داستان ما
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-muted-dark text-[15px] sm:text-base leading-[1.9]">
            طلای شخصی‌سازی‌شده—ساخته‌شده با ظرافت، گرما و لمس ماندگار دست انسان.
          </p>
        </div>
        <SantaSleighDivider />
      </section>

      <section className="shell py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <h2 className="font-serif text-champagne-dark section-title">
              ساخته‌شده برای ماندگاری
            </h2>
            <div className="space-y-5 text-ink text-[15px] sm:text-base leading-[1.9]">
              <p>
                GOLDORA با باوری ساده آغاز شد: زیور ظریف باید از یک فصل فراتر برود. ما طلای توپر گرم ۱۸ عیار، تناسبات سنجیده و نظم آرام آتلیه را گرد هم می‌آوریم تا قطعاتی بسازیم که از نخستین استفاده، حس شخصی داشته باشند.
              </p>
              <p className="text-muted-dark">
                هر فرم در مجموعه‌های کوچک شکل می‌گیرد—قفل‌های دستی، لبه‌های نرم تراش‌خورده و وزن متعادل که با لحظات روزمره و مناسبت‌های ماندگار طبیعی همراه شما حرکت می‌کند.
              </p>
            </div>
            <div>
              <Link href="/customize" className="btn btn-primary">
                <span>وارد آتلیه شوید</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-cream">
                <Image
                  src="/images/our-story-gifting.webp"
                  alt="جعبه‌های هدیه، روبان‌ها و زیور ظریف GOLDORA در نور گرم تراورتن"
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 text-sm leading-6 text-muted-dark">
                ارائه سنجیده و شخصی‌سازی‌شده—تا آخرین جزئیات.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cream/40">
        <div className="shell py-20 sm:py-24">
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-champagne-dark">استانداردهای ما</p>
              <h2 className="mt-3 font-serif text-ink section-title">
                وعده GOLDORA
              </h2>
            </div>
            <p className="max-w-md text-muted-dark text-[15px] sm:text-base leading-[1.9]">
              سه تعهد آرام که هر قطعه خارج‌شده از میز کار ما را هدایت می‌کند.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className="flex h-full flex-col gap-4 rounded-lg border border-line bg-ivory p-8"
              >
                <div>
                  <p className="text-[14px] font-medium text-champagne-dark">
                    {toPersianDigits(String(index + 1).padStart(2, "0"))} · {pillar.label}
                  </p>
                  <h3 className="mt-3 font-serif text-ink card-title">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                  {pillar.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative aspect-video overflow-hidden rounded-lg border border-line bg-cream lg:col-span-7">
            <Image
              src="/images/our-story-jewelry.webp"
              alt="گردنبندها و گوشواره‌های لایه‌لایه طلا روی مانکن زیور در نور گرم آفتاب"
              fill
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="object-cover object-center"
            />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="eyebrow text-champagne-dark">لمس GOLDORA</p>
            <h2 className="font-serif text-ink section-title">
              ساخته‌شده برای مناسبت‌های شما
            </h2>
            <p className="text-muted-dark text-[15px] sm:text-base leading-[1.9]">
              چه سالگرد می‌گیرید، هدیه معنادار انتخاب می‌کنید یا دستبند بی‌همتا طراحی می‌کنید، آتلیه ما شما را به آرامش و ساخت چیزی کاملاً متعلق به شما دعوت می‌کند.
            </p>
            <div>
              <Link href="/customize" className="btn btn-primary">
                <span>یادبود خود را طراحی کنید</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

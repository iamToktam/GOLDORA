import Image from "next/image";
import Link from "next/link";
import ArrowLink from "@/components/ArrowLink";
import CollectionHero from "@/components/CollectionHero";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import CharmShape from "@/components/customization/CharmShape";
import PendantShape from "@/components/customization/PendantShape";
import { createPageMetadata } from "@/lib/seo";
import { toPersianDigits } from "@/lib/format";

export const metadata = createPageMetadata({
  title: "آتلیه زیور سفارش اختصاصی",
  description:
    "شخصی‌سازی GOLDORA را کشف کنید: دستبند یا گردنبند اسمی طراحی کنید و سپس جعبه هدیه، حکاکی و کارت هدیه را شخصی‌سازی کنید.",
  path: "/customize",
  image: "/images/customization-hero.webp",
  imageAlt:
    "گردنبند، گوشواره، دستبند و انگشتر طلا روی مانکن زیور در آتلیه آفتابی",
});

const steps = [
  {
    number: "۰۱",
    title: "داستانتان را بگویید",
    text: "از یک شخص، خاطره یا حس شروع کنید. اغلب جزئیات مهم ساده‌ترین‌ها هستند.",
  },
  {
    number: "۰۲",
    title: "جزئیات را شکل دهید",
    text: "طلا، سنگ‌ها، تناسبات و نشانه‌های کوچک را کاوش کنید که قطعه را شخصی می‌سازند.",
  },
  {
    number: "۰۳",
    title: "آن را مال خود کنید",
    text: "مفهوم را با آتلیه روشن کنید و قطعه‌ای با داستانی بسازید که فقط شما می‌توانید بگویید.",
  },
];

const materials = [
  "طلای زرد ۱۸ عیار",
  "سنگ‌های قیمتی ظریف",
  "مروارید آب شیرین",
  "حکاکی دستی",
];

export default function CustomizePage() {
  return (
    <main className="bg-ivory">
      <CollectionHero
        eyebrow="آتلیه GOLDORA"
        title={
          <>
            داستان شما،
            <br />
            <em className="font-normal text-champagne-dark">در طلا.</em>
          </>
        }
        description="زیور سفارش اختصاصی با گفت‌وگو آغاز می‌شود. ما طلا، فرم و جزئیات را گرد هم می‌آوریم تا قطعه‌ای کاملاً متعلق به شما بسازد."
        image="/images/customization-hero.webp"
        imageAlt="گردنبند، گوشواره، دستبند و انگشتر طلا روی مانکن زیور در آتلیه آفتابی"
        imagePosition="35% center"
      >
        <Link href="/customize#process" className="btn btn-primary">
          <span>کشف روند</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CollectionHero>

      <section
        aria-label="طراحان تعاملی زیور"
        className="shell section-space"
      >
        <div className="reveal max-w-3xl">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
            <p className="eyebrow text-champagne-dark">طراحان تعاملی</p>
          </div>
          <h2 className="editorial-display mt-5 text-5xl sm:text-7xl lg:text-[5.5rem]">
            آن را مال خود کنید
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-muted-dark sm:text-base">
            دو طراح تعاملی دوبعدی را کاوش کنید. جزئیات را انتخاب کنید، شکل قطعه را ببینید و هر زمان خواستید از نو شروع کنید.
          </p>
        </div>

        <div className="reveal mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          <Link
            href="/customize/bracelet"
            className="group relative min-w-0 overflow-hidden border border-line bg-cream/45 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-champagne hover:bg-cream sm:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="eyebrow text-champagne-dark">۰۱ · دستبندها</p>
              <ArrowUpRight className="h-5 w-5 text-champagne-dark transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1" />
            </div>
            <div className="mt-8 flex items-end justify-between gap-4">
              <div>
                <h3 className="font-serif text-3xl leading-none text-ink sm:text-4xl">
                  طراح دستبند
                </h3>
                <p className="mt-5 max-w-md text-sm leading-7 text-muted-dark">
                  زنجیر انتخاب کنید، قلب، ستاره، گل، حرف و موارد دیگر بیفزایید. آویزها را جابه‌جا کنید و پیش‌نمایش تعاملی را ببینید.
                </p>
              </div>
              <svg
                viewBox="-40 -40 80 80"
                aria-hidden="true"
                className="h-20 w-20 shrink-0 opacity-75 transition-transform duration-500 group-hover:rotate-6 sm:h-24 sm:w-24"
              >
                <path
                  d="M-28-5C-28 25 28 25 28-5"
                  fill="none"
                  stroke="#a78657"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <g transform="translate(0 19) scale(0.55)">
                  <CharmShape shape="heart" color="#a78657" />
                </g>
              </svg>
            </div>
            <span className="mt-8 inline-flex min-h-11 items-center border-b border-champagne/60 pb-2 text-[0.65rem] text-ink transition-colors group-hover:text-champagne-dark">
              باز کردن طراح دستبند
            </span>
          </Link>

          <Link
            href="/customize/name-necklace"
            className="group relative min-w-0 overflow-hidden border border-line bg-cream/45 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-champagne hover:bg-cream sm:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="eyebrow text-champagne-dark">۰۲ · گردنبندهای اسمی</p>
              <ArrowUpRight className="h-5 w-5 text-champagne-dark transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1" />
            </div>
            <div className="mt-8 flex items-end justify-between gap-4">
              <div>
                <h3 className="font-serif text-3xl leading-none text-ink sm:text-4xl">
                  طراح گردنبند اسمی
                </h3>
                <p className="mt-5 max-w-md text-sm leading-7 text-muted-dark">
                  آویز اسمی را با انتخاب قاب، فونت و پرداخت طلا شخصی‌سازی کنید. همه جزئیات را در پیش‌نمایش تعاملی دوبعدی ببینید.
                </p>
              </div>
              <svg
                viewBox="-45 -45 90 90"
                aria-hidden="true"
                className="h-20 w-20 shrink-0 opacity-75 transition-transform duration-500 group-hover:rotate-6 sm:h-24 sm:w-24"
              >
                <path
                  d="M-28-25C-28 18 28 18 28-25"
                  fill="none"
                  stroke="#a78657"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <g transform="translate(0 20) scale(0.3)">
                  <PendantShape shape="rectangle" color="#c3a36d" />
                </g>
              </svg>
            </div>
            <span className="mt-8 inline-flex min-h-11 items-center border-b border-champagne/60 pb-2 text-[0.65rem] text-ink transition-colors group-hover:text-champagne-dark">
              باز کردن طراح گردنبند اسمی
            </span>
          </Link>

          <Link
            href="/customize/gift"
            className="group flex min-w-0 flex-col gap-7 bg-stone p-7 text-ink transition-all duration-300 hover:-translate-y-1 sm:flex-row sm:items-center sm:justify-between sm:p-10 md:col-span-2"
          >
            <div>
              <p className="eyebrow text-champagne-dark">۰۳ · بسته‌بندی هدیه</p>
              <h3 className="mt-4 font-serif text-4xl text-ink sm:text-5xl">
                هدیه‌ای شخصی‌سازی‌شده.
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-ink/80">
                زیور شخصی‌سازی‌شده خود را در جعبه‌ای شیک با حکاکی درب و کارت هدیه شخصی ببرید. هر گام را دنبال کنید و بسته کامل را بررسی کنید.
              </p>
            </div>
            <span className="btn btn-primary shrink-0">
              <span>باز کردن بسته‌بندی هدیه</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </section>

      <section id="process" className="scroll-mt-24 border-y border-line bg-cream/40">
        <div className="shell section-space">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-champagne" />
              <p className="eyebrow text-champagne-dark">فرایندی شخصی</p>
            </div>
            <h2 className="editorial-display mt-5 text-5xl sm:text-7xl lg:text-[5rem]">
              از یک حس تا یادبود
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-muted-dark sm:text-base">
              فرایند سفارش اختصاصی ما آرام و همراه با شماست. یک مسیر درست وجود ندارد؛ فقط جزئیاتی که برای شما مهم‌اند.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="border-t border-champagne/60 pt-6">
                <p className="text-[0.62rem] text-champagne-dark">
                  {toPersianDigits(step.number)}
                </p>
                <h3 className="mt-4 font-serif text-3xl text-ink">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted-dark">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-ivory">
        <div className="mx-auto grid max-w-[1520px] lg:grid-cols-2">
          <div className="px-6 py-16 sm:px-10 lg:px-16 lg:py-24 xl:px-24">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-champagne" />
              <p className="eyebrow text-champagne">پالت رنگ</p>
            </div>
            <h2 className="mt-6 max-w-md font-serif text-5xl leading-[1.35] text-ivory sm:text-6xl">
              چند راه برای شخصی کردن آن.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-ivory/75">
              آتلیه جایی برای ایده‌هاست، نه دستورالعمل‌ها. این‌ها نقطه‌های شروع هستند که هنگام ساخت قطعه بی‌همتا به آن‌ها بازمی‌گردیم.
            </p>
            <ul className="mt-8 grid max-w-md grid-cols-2 gap-x-5 gap-y-4 border-y border-ivory/15 py-6 text-xs leading-5 text-ivory/85">
              {materials.map((material) => (
                <li key={material} className="flex items-center gap-3">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-champagne" />
                  {material}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href="/collection" className="btn btn-inverted">
                <span>کشف قطعات آماده پوشیدن</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
          <div className="relative min-h-[460px] overflow-hidden bg-sand sm:min-h-[600px]">
            <Image
              src="/images/atelier-craft.png"
              alt="طلاساز در حال کار دقیق روی میز کارگاه طلا"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover object-center opacity-90"
            />
          </div>
        </div>
      </section>

      <section className="shell section-space">
        <div className="grid gap-8 border-t border-line pt-10 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <p className="eyebrow text-champagne-dark">با وقت قبلی</p>
            <h2 className="mt-4 max-w-lg font-serif text-4xl leading-[1.35] text-ink sm:text-5xl">
              گفت‌وگو، نه معامله.
            </h2>
          </div>
          <div>
            <p className="max-w-md text-sm leading-7 text-muted-dark">
              تجربه سفارش اختصاصی بر گفت‌وگوی شخصی بنا شده است. در این میان، قطعات آماده پوشیدن را ببینید یا راهنمای انتخاب هدیه زیور طلای معنادار را بخوانید.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <ArrowLink href="/journal/choosing-gold-jewelry-as-a-gift">
                خواندن راهنمای هدیه
              </ArrowLink>
              <ArrowLink href="/collection">دیدن مجموعه</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
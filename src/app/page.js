import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import SantaSleighDivider from "@/components/SantaSleighDivider";
import { categories, products } from "@/data/products";
import { createPageMetadata } from "@/lib/seo";
import { toPersianDigits } from "@/lib/format";

export const metadata = createPageMetadata({
  title: "زیورآلات ظریف، شخصی‌سازی‌شده",
  description:
    "زیور طلای ظریف GOLDORA، کلکسیون‌های سنجیده و قطعات شخصی‌سازی‌شده برای لحظات معنادار روزمره را کشف کنید.",
  path: "/",
  image: "/images/og-goldora.jpg",
  imageAlt: "پرتره هنری GOLDORA با زیور طلای لایه‌لایه",
});

export default function HomePage() {
  const featuredProducts = categories.flatMap((category) =>
    products
      .filter((product) => product.category === category.slug)
      .slice(0, 2),
  );

  return (
    <main className="bg-ivory">
      {/* 1. Editorial Hero Section */}
      <section className="relative bg-stone text-ink">
        <div className="shell pb-12 pt-4 sm:pb-16 lg:pb-20">
          {/* Massive Full-Width Display Wordmark */}
          <h1
            aria-label="GOLDORA"
            dir="ltr"
            className="relative z-20 select-none text-center font-serif text-ink hero-title"
          >
            GOLDORA
          </h1>

          {/* Wide 16:9 Editorial Hero Banner */}
          <div className="relative z-10 mt-6 aspect-[16/9] w-full overflow-hidden bg-stone-dark sm:mt-8">
            <Image
              src="/images/hero-campaign.jpeg"
              alt="کلکسیون زیور طلای GOLDORA روی پایه‌های سوئد بژ گرم و مرمر تراورتن"
              fill
              priority
              sizes="(max-width: 1520px) 96vw, 1400px"
              className="object-cover object-center"
            />
          </div>

          {/* Editorial Hero Footer Strip */}
          <div className="mt-8 grid items-end gap-10 border-t border-ink/20 pt-8 sm:mt-10 sm:pt-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            {/* Left: Editorial Intro + Pill CTA */}
            <div className="flex flex-col items-start">
              <p className="font-serif text-ink section-title">
                کلکسیون ۲۰۲۶
              </p>
              <p className="mt-3 max-w-md text-ink/80 text-[15px] sm:text-base leading-[1.9]">
                زیور ظریف برای سبک زندگی، عزیزان و لحظاتی که ارزش نگه داشتن دارند.
              </p>
              <Link href="/collection" className="btn btn-primary mt-6">
                <span>کاوش</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Right: Tagline + Category Stack */}
            <div className="flex flex-col gap-6">
              <p className="text-start font-serif text-ink leading-[1.9] lg:text-end">
                طلای شخصی‌سازی‌شده برای لحظات ماندگار
              </p>

              <nav aria-label="دسته‌بندی مجموعه" className="w-full">
                <ul className="grid grid-cols-1 divide-y divide-ink/20 border-y border-ink/20 sm:grid-cols-2 sm:gap-x-8">
                  {categories.map((category) => (
                    <li key={category.slug}>
                      <Link
                        href={`/collection/${category.slug}`}
                        className="group flex min-h-12 items-center justify-between py-2.5 text-[14px] font-medium text-ink transition-opacity hover:opacity-70"
                      >
                        <span>{category.name}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>
        <SantaSleighDivider />
      </section>

      {/* 2. Editorial Story / About Section */}
      <section id="story" className="scroll-mt-20 bg-ivory py-20 sm:py-28 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Left Column: Giant Muted Serif Heading + Story Copy + Pill CTA */}
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-stone-display section-title">
                داستان
                <br />
                ما
              </h2>
              <div className="mt-10 max-w-md space-y-5 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                <p>
                  GOLDORA با ایده‌ای ساده آغاز شد: زیور باید فراتر از یک ترند باشد. ما طلای گرم ۱۸ عیار، تناسبات سنجیده و لمس انسانی آتلیه را گرد هم می‌آوریم تا قطعاتی بسازیم که از نخستین استفاده، حس شخصی داشته باشند.
                </p>
                <p>
                  هر قطعه با ظرافت و درخشش شکل می‌گیرد—برای همراهی طبیعی شما در لحظات روزمره و مناسبت‌های ارزشمند طراحی شده است.
                </p>
                <p>
                  چه برای مناسبت‌های مهم هدیه می‌خرید، چه هدیه‌ای معنادار انتخاب می‌کنید یا یادبود بی‌همتا در آتلیه طراحی می‌کنید، ما شما را به ساخت قطعه‌ای طلایی کاملاً متعلق به خود دعوت می‌کنیم.
                </p>
              </div>
            </div>

            <div className="mt-8 lg:mt-12">
              <Link href="/our-story" className="btn btn-primary">
                <span>وارد آتلیه شوید</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Lead Editorial Paragraph + Rounded-Top-Left Framed Image */}
          <div className="flex flex-col justify-between gap-10">
            <p className="max-w-lg text-muted-dark text-[15px] sm:text-base leading-[1.9]">
              در GOLDORA باور داریم زیور چیزی فراتر از اکسسوری است؛ بیانگر گرما، خاطره و هنر آرام است. هر فرم، شکل ماندگار را با جایی برای داستان شما متعادل می‌کند.
            </p>

            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-ss-[110px] bg-cream sm:rounded-ss-[170px] lg:rounded-ss-[210px]">
              <Image
                src="/images/atelier-wide.png"
                alt="صنعتگر در حال ساخت دقیق یک قطعه زیور طلای دستی"
                fill
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Categories Section ("OUR PRODUCTS") */}
      <section
        aria-labelledby="our-products-heading"
        className="w-full bg-[#FAF7F2] py-12 text-ink sm:py-16"
      >
        <div className="shell">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="our-products-heading"
                className="font-serif text-ink section-title"
              >
                قطعات ما
              </h2>
              <p className="mt-1 max-w-md text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                تراش‌خورده از طلای توپر ۱۸ عیار برای لحظات روزمره—هر فرم امضادار را کاوش کنید.
              </p>
            </div>
            <Link
              href="/collection"
              className="group inline-flex min-h-11 w-fit shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-full border border-line bg-ivory px-6 py-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-cream sm:self-auto"
            >
              <span>دیدن همه</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => {
              const count = products.filter(
                (product) => product.category === category.slug,
              ).length;
              const descriptor =
                category.slug === "necklaces"
                  ? "آویزها و زنجیرها"
                  : category.slug === "bracelets"
                    ? "دستبندها و حلقه‌ها"
                    : "";
              const subtitle = `${toPersianDigits(count)} ${count === 1 ? "قطعه" : "قطعه‌ها"}${
                descriptor ? ` · ${descriptor}` : ""
              }`;

              return (
                <CategoryCard
                  key={category.slug}
                  category={{ ...category, subtitle }}
                  index={index}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Products ("OUR MOST LOVED CREATIONS") */}
      <section
        aria-labelledby="most-loved-heading"
        className="bg-ivory py-20 sm:py-28 lg:py-32"
      >
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="most-loved-heading"
              className="text-stone-display max-w-4xl section-title"
            >
              محبوب‌ترین
              <br />
              قطعات
            </h2>

            <Link href="/collection" className="btn btn-secondary w-fit shrink-0">
              <span>دیدن همه قطعات</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="reveal mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <ProductCard
                key={product.slug}
                product={product}
                priority={index < 4}
                sizes="(max-width: 1023px) 50vw, 25vw"
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

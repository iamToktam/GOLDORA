import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import CollectionHero from "@/components/CollectionHero";
import ProductGrid from "@/components/ProductGrid";
import { categories, products } from "@/data/products";
import { createPageMetadata } from "@/lib/seo";
import { formatNumber } from "@/lib/format";

export const metadata = createPageMetadata({
  title: "کلکسیون زیور طلای ظریف",
  description:
    "گردنبندها، انگشترها، گوشواره‌ها و دستبندهای GOLDORA را در طلای زرد گرم، با فرم‌هایی برای هر مناسبت کاوش کنید.",
  path: "/collection",
  image: "/images/collection-still-life.webp",
  imageAlt: "گردنبندها، دستبندها و انگشترهای طلای GOLDORA روی سنگ تراورتن و کتان",
});

export default function CollectionPage() {
  return (
    <main className="bg-ivory">
      <CollectionHero
        eyebrow="برگزیده GOLDORA"
        title={
          <>
            زیور با
            <br />
            <em className="font-normal text-champagne-dark">
              نگاهی متمایز.
            </em>
          </>
        }
        description="کلکسیونی سنجیده از قطعات طلای ظریف، برای روزمره و مناسبت‌هایی که به کمی درخشش بیشتر نیاز دارند."
        image="/images/collection-still-life.webp"
        imageAlt="گردنبندها، دستبندها و انگشترهای طلا روی سنگ تراورتن و کتان"
      >
        <Link href="/collection#all-pieces" className="btn btn-primary">
          <span>دیدن همه قطعات</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CollectionHero>

      <nav
        aria-label="دسته‌بندی مجموعه"
        className="border-b border-line bg-ivory"
      >
        <div className="shell flex flex-wrap gap-x-6 gap-y-1 py-2 text-[0.65rem] font-medium sm:gap-x-8 sm:py-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/collection/${category.slug}`}
              className="inline-flex min-h-11 shrink-0 items-center border-b border-transparent text-ink/80 transition-colors hover:border-ink hover:text-ink"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </nav>

      <section id="all-pieces" className="shell section-space scroll-mt-24">
        <div className="flex flex-col gap-6 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-champagne" />
              <p className="eyebrow text-champagne-dark">برگزیده کامل</p>
            </div>
            <h2 className="editorial-display mt-4 text-5xl sm:text-7xl lg:text-[5.5rem]">
              همه قطعات
            </h2>
          </div>
          <p className="w-fit border border-line px-4 py-2 text-[0.62rem] text-muted-dark">
            {formatNumber(products.length)} قطعه
          </p>
        </div>

        <div className="reveal mt-12">
          <ProductGrid products={products} priority />
        </div>
      </section>

      <section className="bg-stone text-ink">
        <div className="shell flex flex-col gap-8 py-16 sm:py-20 md:flex-row md:items-center md:justify-between lg:py-24">
          <div>
            <p className="eyebrow text-champagne-dark">نمی‌دانید از کجا شروع کنید؟</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.35] text-ink sm:text-5xl">
              بگذارید آتلیه قطعه مناسب شما را بیابد.
            </h2>
          </div>
          <Link href="/customize" className="btn btn-primary w-fit shrink-0">
            <span>کشف شخصی‌سازی</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import { categories, products } from "@/data/products";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Fine Jewelry, Made Personal",
  description:
    "Discover GOLDORA fine gold jewelry, considered collections, and personalized pieces made for meaningful everyday moments.",
  path: "/",
  image: "/images/og-goldora.jpg",
  imageAlt: "Editorial GOLDORA portrait styled with layered gold jewelry",
});

export default function HomePage() {
  const featuredProducts = categories.flatMap((category) =>
    products
      .filter((product) => product.category === category.slug)
      .slice(0, 2),
  );

  return (
    <main className="overflow-hidden bg-ivory">
      {/* 1. Editorial Hero Section */}
      <section className="relative bg-stone text-ink">
        <div className="shell pb-12 pt-4 sm:pb-16 lg:pb-20">
          {/* Massive Full-Width Display Wordmark */}
          <h1
            aria-label="GOLDORA"
            className="relative z-20 select-none text-center font-serif text-[19vw] font-normal uppercase leading-[0.82] tracking-[-0.03em] text-ink lg:text-[17vw] 2xl:text-[16rem]"
          >
            GOLDORA
          </h1>

          {/* Wide 16:9 Editorial Hero Banner */}
          <div className="relative z-10 mt-6 aspect-[16/9] w-full overflow-hidden bg-stone-dark sm:mt-8">
            <Image
              src="/images/hero-campaign.jpeg"
              alt="GOLDORA fine gold jewelry collection arranged on warm beige suede stands and travertine marble"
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
              <p className="font-serif text-3xl uppercase leading-[1.02] tracking-[-0.02em] text-ink sm:text-4xl">
                Collection 2026
              </p>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-ink/80 sm:text-sm">
                Fine jewelry for the way you live, the people you love, and the moments worth keeping.
              </p>
              <Link href="/collection" className="btn btn-primary mt-6">
                <span>Discover</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Right: Tagline + Category Stack */}
            <div className="flex flex-col gap-6">
              <p className="text-left font-serif text-lg uppercase leading-[1.18] tracking-[0.02em] text-ink sm:text-xl lg:text-right">
                Gold, made personal for timeless moments
              </p>

              <nav aria-label="Collection categories" className="w-full">
                <ul className="grid grid-cols-1 divide-y divide-ink/20 border-y border-ink/20 sm:grid-cols-2 sm:gap-x-8">
                  {categories.map((category) => (
                    <li key={category.slug}>
                      <Link
                        href={`/collection/${category.slug}`}
                        className="group flex min-h-12 items-center justify-between py-2.5 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-70"
                      >
                        <span>{category.name}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Editorial Story / About Section */}
      <section id="story" className="scroll-mt-20 bg-ivory py-20 sm:py-28 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Left Column: Giant Muted Serif Heading + Story Copy + Pill CTA */}
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="editorial-display text-6xl sm:text-7xl lg:text-[6.2rem] xl:text-[7.2rem]">
                Our
                <br />
                Story
              </h2>
              <div className="mt-10 max-w-md space-y-5 text-xs leading-6 text-muted-dark sm:text-sm sm:leading-7">
                <p>
                  GOLDORA began with a simple idea: jewelry should hold more than a trend. We bring together warm 18k gold, considered proportion, and the human touch of the atelier to make pieces that feel personal from the first wear.
                </p>
                <p>
                  Every piece is shaped with restraint and radiance—designed to move naturally with you through everyday rituals and the occasions worth keeping.
                </p>
                <p>
                  Whether you are marking a milestone, choosing a meaningful gift, or designing a one-of-a-kind keepsake in our atelier, we invite you to make gold unmistakably yours.
                </p>
              </div>
            </div>

            <div className="mt-8 lg:mt-12">
              <Link href="/customize" className="btn btn-primary">
                <span>Step into the atelier</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Lead Editorial Paragraph + Rounded-Top-Left Framed Image */}
          <div className="flex flex-col justify-between gap-10">
            <p className="max-w-lg text-xs leading-6 text-muted-dark sm:text-sm sm:leading-7">
              At GOLDORA, we believe jewelry is more than an accessory; it is an expression of warmth, memory, and quiet craftsmanship. Each silhouette balances timeless form with room for your own story.
            </p>

            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-tl-[110px] bg-cream sm:rounded-tl-[170px] lg:rounded-tl-[210px]">
              <Image
                src="/images/atelier-wide.png"
                alt="Artisan carefully crafting a piece of gold jewelry by hand"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Categories Section ("OUR PRODUCTS") */}
      <section
        aria-labelledby="our-products-heading"
        className="w-full bg-[#FAF7F2] px-6 py-10 text-[#1E1A17]"
      >
        <div className="mx-auto w-full max-w-[1520px]">
          <div className="mb-7 flex flex-col gap-3">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2
                id="our-products-heading"
                className="font-serif text-[32px] font-normal uppercase leading-[0.95] tracking-[0.03em] text-[#1E1A17] sm:text-[38px]"
              >
                Our Products
              </h2>
              <Link
                href="/collection"
                className="group inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full border border-[#1E1A17]/20 bg-[#FAF7F2] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#1E1A17] transition-colors duration-300 hover:bg-[#1E1A17] hover:text-[#FAF7F2]"
              >
                <span>View All</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
            <p className="max-w-[38ch] text-[13px] leading-relaxed text-[#786958]">
              Sculpted in 18k solid gold for daily rituals—explore each signature silhouette.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {categories.map((category, index) => {
              const count = products.filter(
                (product) => product.category === category.slug,
              ).length;
              const descriptor =
                category.slug === "necklaces"
                  ? "Pendants & Chains"
                  : category.slug === "bracelets"
                    ? "Cuffs & Links"
                    : "";
              const subtitle = `${count} ${count === 1 ? "Piece" : "Pieces"}${
                descriptor ? ` · ${descriptor}` : ""
              }`;

              return (
                <CategoryCard
                  key={category.slug}
                  category={{ ...category, subtitle }}
                  index={index}
                  variant={
                    index === 0
                      ? "featured"
                      : index === categories.length - 1
                        ? "wide"
                        : "paired"
                  }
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
              className="editorial-display max-w-4xl text-5xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.5rem]"
            >
              Our Most
              <br />
              Loved
              <br />
              Creations
            </h2>

            <Link href="/collection" className="btn btn-secondary w-fit shrink-0">
              <span>View all pieces</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="reveal mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <ProductCard
                key={product.slug}
                product={product}
                priority={index < 4}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

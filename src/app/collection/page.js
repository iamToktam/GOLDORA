import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import CollectionHero from "@/components/CollectionHero";
import ProductGrid from "@/components/ProductGrid";
import { categories, products } from "@/data/products";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Fine Gold Jewelry Collection",
  description:
    "Explore GOLDORA necklaces, rings, earrings, and bracelets in warm yellow gold, with considered forms for every occasion.",
  path: "/collection",
  image: "/images/collection-still-life.webp",
  imageAlt: "GOLDORA gold necklaces, bracelets, and rings on travertine stone and linen",
});

export default function CollectionPage() {
  return (
    <main className="bg-ivory">
      <CollectionHero
        eyebrow="The GOLDORA edit"
        title={
          <>
            Jewelry with
            <br />
            <em className="font-normal text-champagne-dark">
              a point of view.
            </em>
          </>
        }
        description="A considered collection of fine gold pieces, made for the everyday and the occasions that ask for a little more."
        image="/images/collection-still-life.webp"
        imageAlt="Gold necklaces, bracelets, and rings arranged on travertine stone and linen"
      >
        <Link href="/collection#all-pieces" className="btn btn-primary">
          <span>Explore all pieces</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CollectionHero>

      <nav
        aria-label="Collection categories"
        className="border-b border-line bg-ivory"
      >
        <div className="shell flex gap-x-8 gap-y-3 overflow-x-auto py-3 text-[0.65rem] font-medium uppercase tracking-[0.2em] sm:flex-wrap sm:py-4">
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
              <p className="eyebrow text-champagne-dark">The full edit</p>
            </div>
            <h2 className="editorial-display mt-4 text-5xl sm:text-7xl lg:text-[5.5rem]">
              All Pieces
            </h2>
          </div>
          <p className="w-fit border border-line px-4 py-2 text-[0.62rem] uppercase tracking-[0.18em] text-muted-dark">
            {products.length} pieces
          </p>
        </div>

        <div className="reveal mt-12">
          <ProductGrid products={products} priority />
        </div>
      </section>

      <section className="bg-stone text-ink">
        <div className="shell flex flex-col gap-8 py-16 sm:py-20 md:flex-row md:items-center md:justify-between lg:py-24">
          <div>
            <p className="eyebrow text-champagne-dark">Not sure where to begin?</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl uppercase leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl">
              Let the atelier help you find your piece.
            </h2>
          </div>
          <Link href="/customize" className="btn btn-primary w-fit shrink-0">
            <span>Discover customization</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
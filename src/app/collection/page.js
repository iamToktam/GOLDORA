import Link from "next/link";
import ArrowLink from "@/components/ArrowLink";
import CollectionHero from "@/components/CollectionHero";
import ProductGrid from "@/components/ProductGrid";
import { categories, products } from "@/data/products";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Fine Gold Jewelry Collection",
  description:
    "Explore GOLDORA necklaces, rings, earrings, and bracelets in warm yellow gold, with considered forms for every occasion.",
  path: "/collection",
  image: "/images/campaign-portrait.webp",
  imageAlt: "GOLDORA editorial portrait wearing elegant gold necklaces",
});

export default function CollectionPage() {
  return (
    <main>
      <CollectionHero
        eyebrow="The GOLDORA edit"
        title={
          <>
            Jewelry with
            <br />
            <em className="font-normal text-champagne-dark">a point of view.</em>
          </>
        }
        description="A considered collection of fine gold pieces, made for the everyday and the occasions that ask for a little more."
        image="/images/campaign-portrait.webp"
        imageAlt="Portrait of a model wearing elegant gold necklaces on a soft neutral background"
      >
        <ArrowLink href="/collection#all-pieces">Explore all pieces</ArrowLink>
      </CollectionHero>

      <nav
        aria-label="Collection categories"
        className="border-b border-line bg-ivory"
      >
        <div className="mx-auto flex max-w-[1440px] flex-wrap gap-x-7 gap-y-3 px-6 py-5 text-[0.62rem] uppercase tracking-[0.18em] sm:px-10">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/collection/${category.slug}`}
              className="inline-flex min-h-11 items-center transition-colors hover:text-champagne-dark"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </nav>

      <section id="all-pieces" className="scroll-mt-8 mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:py-24">
        <div className="flex items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="text-[0.62rem] uppercase tracking-[0.22em] text-champagne-dark">The full edit</p>
            <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">All pieces</h2>
          </div>
          <p className="text-xs text-muted-dark">{products.length} pieces</p>
        </div>
        <div className="mt-10">
          <ProductGrid products={products} />
        </div>
      </section>

      <section className="border-t border-line bg-cream">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-12 sm:px-10 md:flex-row md:items-center md:justify-between lg:py-16">
          <div>
            <p className="text-[0.62rem] uppercase tracking-[0.22em] text-champagne-dark">Not sure where to begin?</p>
            <h2 className="mt-3 font-serif text-3xl text-ink sm:text-4xl">Let the atelier help you find your piece.</h2>
          </div>
          <ArrowLink href="/customize">Discover customization</ArrowLink>
        </div>
      </section>
    </main>
  );
}

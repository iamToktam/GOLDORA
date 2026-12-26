import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowLink from "@/components/ArrowLink";
import CollectionHero from "@/components/CollectionHero";
import ProductGrid from "@/components/ProductGrid";
import { categories, getCategory, getProductsByCategory } from "@/data/products";

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }) {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    return { title: "Collection" };
  }

  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params }) {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(slug);
  const otherCategories = categories.filter((item) => item.slug !== slug);

  return (
    <main>
      <CollectionHero
        eyebrow="The GOLDORA collection"
        title={
          <>
            {category.name}
            <br />
            <em className="font-normal text-champagne">with intention.</em>
          </>
        }
        description={category.description}
        image={category.image}
        imageAlt={category.imageAlt}
      >
        <ArrowLink href="/collection">View the full collection</ArrowLink>
      </CollectionHero>

      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:py-24">
        <div className="flex items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <Link
              href="/collection"
              className="text-[0.62rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-champagne"
            >
              ← All pieces
            </Link>
            <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">{category.name}</h2>
          </div>
          <p className="text-xs text-muted">{categoryProducts.length} pieces</p>
        </div>
        <div className="mt-10">
          <ProductGrid products={categoryProducts} columns={3} />
        </div>
      </section>

      <section className="border-t border-line bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:py-16">
          <p className="text-[0.62rem] uppercase tracking-[0.22em] text-champagne">Continue exploring</p>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                href={`/collection/${item.slug}`}
                className="font-serif text-2xl text-ink transition-colors hover:text-champagne"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

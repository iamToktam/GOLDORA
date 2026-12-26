import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowLink from "@/components/ArrowLink";
import Breadcrumb from "@/components/Breadcrumb";
import CollectionHero from "@/components/CollectionHero";
import ProductGrid from "@/components/ProductGrid";
import StructuredData from "@/components/StructuredData";
import { categories, getCategory, getProductsByCategory } from "@/data/products";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbStructuredData } from "@/lib/structured-data";

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }) {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    return {
      title: "Collection Not Found",
      description: "The requested GOLDORA collection could not be found.",
      robots: { index: false, follow: false },
    };
  }

  return createPageMetadata({
    title: `${category.name} Collection`,
    description: category.description,
    path: `/collection/${slug}`,
    image: category.image,
    imageAlt: category.imageAlt,
  });
}

export default async function CategoryPage({ params }) {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(slug);
  const otherCategories = categories.filter((item) => item.slug !== slug);
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Collection", href: "/collection" },
    { name: category.name, path: `/collection/${slug}` },
  ];

  return (
    <main>
      <StructuredData data={breadcrumbStructuredData(breadcrumbItems)} />
      <div className="mx-auto max-w-[1440px] px-6 pt-4 sm:px-10">
        <Breadcrumb items={breadcrumbItems} />
      </div>
      <CollectionHero
        eyebrow="The GOLDORA collection"
        title={
          <>
            {category.name}
            <br />
            <em className="font-normal text-champagne-dark">with intention.</em>
          </>
        }
        description={category.description}
        image={category.image}
        imageAlt={category.imageAlt}
      >
        <ArrowLink href="/collection">View the full collection</ArrowLink>
      </CollectionHero>

      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:py-24">
        <div className="flex flex-col items-start gap-3 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <Link
              href="/collection"
              className="inline-flex min-h-11 items-center text-[0.62rem] uppercase tracking-[0.18em] text-muted-dark transition-colors hover:text-champagne-dark"
            >
              ← All pieces
            </Link>
            <h2 className="mt-1 font-serif text-4xl text-ink sm:text-5xl">{category.name}</h2>
          </div>
          <p className="shrink-0 text-xs text-muted-dark">{categoryProducts.length} pieces</p>
        </div>
        <div className="mt-10">
          <ProductGrid products={categoryProducts} columns={3} />
        </div>
      </section>

      <section className="border-t border-line bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:py-16">
          <p className="text-[0.62rem] uppercase tracking-[0.22em] text-champagne-dark">Continue exploring</p>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                href={`/collection/${item.slug}`}
                className="inline-flex min-h-11 items-center font-serif text-2xl text-ink transition-colors hover:text-champagne-dark"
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

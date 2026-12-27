import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowLink from "@/components/ArrowLink";
import Breadcrumb from "@/components/Breadcrumb";
import CollectionHero from "@/components/CollectionHero";
import ProductGrid from "@/components/ProductGrid";
import StructuredData from "@/components/StructuredData";
import { ArrowUpRight } from "@/components/Icons";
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
    <main className="bg-ivory">
      <StructuredData data={breadcrumbStructuredData(breadcrumbItems)} />
      <div className="shell pt-4">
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

      <section className="shell section-space">
        <div className="flex flex-col gap-4 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <Link
              href="/collection"
              className="inline-flex min-h-11 items-center text-[0.62rem] uppercase tracking-[0.18em] text-muted-dark transition-colors hover:text-champagne-dark"
            >
              ← All pieces
            </Link>
            <h2 className="mt-2 font-serif text-4xl tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">{category.name}</h2>
          </div>
          <p className="w-fit border border-line px-4 py-2 text-[0.62rem] uppercase tracking-[0.16em] text-muted-dark">{categoryProducts.length} pieces</p>
        </div>
        <div className="reveal mt-10 sm:mt-12">
          <ProductGrid products={categoryProducts} columns={3} />
        </div>
      </section>

      <section className="border-t border-line bg-cream/45">
        <div className="shell py-14 sm:py-16 lg:py-20">
          <p className="eyebrow text-champagne-dark">Continue exploring</p>
          <div className="mt-7 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                href={`/collection/${item.slug}`}
                className="group flex min-h-16 items-center justify-between border-b border-line font-serif text-3xl text-ink transition-colors hover:text-champagne-dark"
              >
                {item.name}
                <ArrowUpRight className="h-5 w-5 text-champagne-dark transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

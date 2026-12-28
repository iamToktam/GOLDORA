import Image from "next/image";
import { notFound } from "next/navigation";
import ArrowLink from "@/components/ArrowLink";
import Breadcrumb from "@/components/Breadcrumb";
import ProductGrid from "@/components/ProductGrid";
import ProductPurchasePanel from "@/components/ProductPurchasePanel";
import SectionHeading from "@/components/SectionHeading";
import StructuredData from "@/components/StructuredData";
import { getCategory, getProduct, products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { createPageMetadata } from "@/lib/seo";
import {
  breadcrumbStructuredData,
  productStructuredData,
} from "@/lib/structured-data";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return {
      title: "Piece Not Found",
      description: "The requested GOLDORA piece could not be found.",
      robots: { index: false, follow: false },
    };
  }

  return createPageMetadata({
    title: product.name,
    description: product.shortDescription,
    path: `/product/${slug}`,
    image: product.image,
    imageAlt: product.imageAlt,
  });
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  const category = getCategory(product.category);
  const relatedProducts = [
    ...products.filter(
      (item) => item.category === product.category && item.slug !== product.slug,
    ),
    ...products.filter(
      (item) => item.category !== product.category && item.slug !== product.slug,
    ),
  ].slice(0, 3);

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Collection", href: "/collection" },
    { name: category.name, href: `/collection/${product.category}` },
    { name: product.name, path: `/product/${product.slug}` },
  ];

  const customizationHref =
    product.category === "bracelets"
      ? "/customize/bracelet"
      : product.category === "necklaces"
        ? "/customize/name-necklace"
        : "/customize";

  const customizationLabel =
    product.category === "bracelets"
      ? "Customize Bracelet"
      : product.category === "necklaces"
        ? "Design a Name Necklace"
        : "Bespoke Atelier";

  return (
    <main className="bg-ivory">
      <StructuredData data={productStructuredData(product)} />
      <StructuredData data={breadcrumbStructuredData(breadcrumbItems)} />

      <div className="shell py-4">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      {/* Product Showcase & Purchase Panel */}
      <section className="mx-auto grid max-w-[1520px] lg:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden bg-cream">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover object-center"
          />
          <span className="absolute bottom-5 left-5 bg-ivory/90 px-3 py-2 text-[0.54rem] uppercase tracking-[0.2em] text-champagne-dark backdrop-blur-sm sm:bottom-8 sm:left-8">
            The GOLDORA edit
          </span>
        </div>

        <div className="flex min-w-0 flex-col justify-center px-6 py-12 sm:px-10 lg:px-16 lg:py-20 xl:px-24">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
            <p className="eyebrow text-champagne-dark">
              {category.name} · 18k Fine Gold
            </p>
          </div>

          <h1 className="mt-5 max-w-lg break-words font-serif text-4xl uppercase leading-[0.98] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">
            {product.name}
          </h1>

          <p className="mt-5 font-serif text-2xl tracking-wide text-ink">
            {formatPrice(product.price)}
          </p>

          <p className="mt-5 max-w-md text-sm leading-7 text-muted-dark sm:text-base sm:leading-8">
            {product.description}
          </p>

          <div className="max-w-md">
            <ProductPurchasePanel
              product={product}
              customizationHref={customizationHref}
              customizationLabel={customizationLabel}
            />
          </div>
        </div>
      </section>

      {/* Editorial Craftsmanship Strip */}
      <section className="border-y border-line bg-cream/45">
        <div className="shell section-space">
          <SectionHeading
            eyebrow="The GOLDORA perspective"
            title="Considered from every angle."
            description="Each GOLDORA piece is presented with its material, finish, and proportions in mind—so the details are as important as the silhouette."
          />
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              [
                "01",
                "Warm by nature",
                "Yellow gold brings a soft radiance to every detail.",
              ],
              [
                "02",
                "Finished with care",
                "Polish, texture, and proportion are balanced by hand.",
              ],
              [
                "03",
                "Yours for years",
                "A timeless form designed to live in your everyday rotation.",
              ],
            ].map(([number, title, text]) => (
              <div key={number} className="border-t border-champagne/50 pt-5">
                <p className="text-[0.58rem] uppercase tracking-[0.22em] text-champagne-dark">
                  {number}
                </p>
                <h3 className="mt-3 font-serif text-2xl text-ink sm:text-3xl">
                  {title}
                </h3>
                <p className="mt-3 text-xs leading-6 text-muted-dark sm:text-sm">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Creations */}
      <section className="shell section-space">
        <SectionHeading
          eyebrow="Continue the edit"
          title="You may also like"
          action={
            <ArrowLink href={`/collection/${product.category}`}>
              More {category.name.toLowerCase()}
            </ArrowLink>
          }
        />
        <div className="reveal mt-10 sm:mt-12">
          <ProductGrid products={relatedProducts} columns={3} />
        </div>
      </section>
    </main>
  );
}
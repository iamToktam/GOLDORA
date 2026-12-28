import Image from "next/image";
import { notFound } from "next/navigation";
import ArrowLink from "@/components/ArrowLink";
import Breadcrumb from "@/components/Breadcrumb";
import ProductGrid from "@/components/ProductGrid";
import ProductPurchasePanel from "@/components/ProductPurchasePanel";
import SectionHeading from "@/components/SectionHeading";
import SantaSleighDivider from "@/components/SantaSleighDivider";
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
      title: "قطعه یافت نشد",
      description: "قطعه GOLDORA درخواستی یافت نشد.",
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
    { name: "خانه", href: "/" },
    { name: "مجموعه", href: "/collection" },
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
      ? "شخصی‌سازی دستبند"
      : product.category === "necklaces"
        ? "طراحی گردنبند اسمی"
        : "آتلیه سفارش اختصاصی";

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
          <span className="absolute bottom-5 start-5 bg-ivory/90 px-3 py-2 text-[14px] text-champagne-dark backdrop-blur-sm sm:bottom-8 sm:start-8">
            برگزیده GOLDORA
          </span>
        </div>

        <div className="flex min-w-0 flex-col justify-center px-6 py-12 sm:px-10 lg:px-16 lg:py-20 xl:px-24">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
            <p className="eyebrow text-champagne-dark">
              {category.name} · طلای ظریف ۱۸ عیار
            </p>
          </div>

          <h1 className="mt-5 max-w-lg break-words font-serif text-ink hero-title">
            {product.name}
          </h1>

          <p className="mt-5 font-serif text-[20px] leading-[1.4] text-ink sm:text-[24px]">
            {formatPrice(product.price)}
          </p>

          <p className="mt-5 max-w-md text-muted-dark text-[15px] sm:text-base leading-[1.9]">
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
        <SantaSleighDivider />
      </section>

      {/* Editorial Craftsmanship Strip */}
      <section className="border-b border-line bg-cream/45">
        <div className="shell section-space">
          <SectionHeading
            eyebrow="نگاه GOLDORA"
            title="از هر زاویه سنجیده."
            description="هر قطعه GOLDORA با توجه به جنس، پرداخت و تناسبات ارائه می‌شود—تا جزئیات به اندازه فرم مهم باشند."
          />
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              [
                "۰۱",
                "طبیعتاً گرم",
                "طلای زرد درخششی نرم به هر جزئیات می‌آورد.",
              ],
              [
                "۰۲",
                "با دقت پرداخت شده",
                "صیقل، بافت و تناسب به دست متعادل شده‌اند.",
              ],
              [
                "۰۳",
                "برای سال‌ها متعلق به شما",
                "فرمی ماندگار که در استفاده روزمره شما جای می‌گیرد.",
              ],
            ].map(([number, title, text]) => (
              <div key={number} className="border-t border-champagne/50 pt-5">
                <p className="text-[14px] text-champagne-dark">
                  {number}
                </p>
                <h3 className="mt-3 font-serif text-ink card-title">
                  {title}
                </h3>
                <p className="mt-3 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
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
          eyebrow="ادامه برگزیده"
          title="شاید این‌ها را هم بپسندید"
          action={
            <ArrowLink href={`/collection/${product.category}`}>
              بیشتر {category.name}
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
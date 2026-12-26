import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowLink from "@/components/ArrowLink";
import ProductGrid from "@/components/ProductGrid";
import SectionHeading from "@/components/SectionHeading";
import { getCategory, getProduct, products } from "@/data/products";
import { formatPrice } from "@/lib/format";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return { title: "Piece not found" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  const category = getCategory(product.category);
  const relatedProducts = products
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);
  const details = [
    ["Material", product.material],
    ["Finish", product.finish],
    ["Dimensions", product.dimensions],
    ["Stones", product.stones],
  ];

  return (
    <main>
      <div className="mx-auto max-w-[1440px] px-6 py-6 sm:px-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[0.62rem] uppercase tracking-[0.16em] text-muted">
          <Link href="/collection" className="transition-colors hover:text-champagne">Collection</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/collection/${product.category}`} className="transition-colors hover:text-champagne">
            {category.name}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{product.name}</span>
        </nav>
      </div>

      <section className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden bg-cream">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-16 lg:py-20 xl:px-24">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-champagne">
            {category.name} · The GOLDORA edit
          </p>
          <h1 className="mt-5 max-w-lg font-serif text-5xl leading-[0.98] tracking-[-0.035em] text-ink sm:text-6xl">
            {product.name}
          </h1>
          <p className="mt-5 text-lg tracking-wide text-ink">{formatPrice(product.price)}</p>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted">{product.description}</p>

          <dl className="mt-8 border-t border-line">
            {details.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[110px_1fr] gap-4 border-b border-line py-3 text-xs leading-5">
                <dt className="uppercase tracking-[0.14em] text-muted">{label}</dt>
                <dd className="text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 border border-line p-6">
            <p className="font-serif text-2xl text-ink">Make it personal.</p>
            <p className="mt-2 max-w-sm text-xs leading-6 text-muted">
              Discover how a thoughtful detail can turn a beautiful piece into something entirely your own.
            </p>
            <div className="mt-5">
              <ArrowLink href="/customize">Explore the bespoke atelier</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:py-20">
          <SectionHeading
            eyebrow="The GOLDORA perspective"
            title="Considered from every angle."
            description="Each GOLDORA piece is presented with its material, finish, and proportions in mind—so the details are as important as the silhouette."
          />
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              ["01", "Warm by nature", "Yellow gold brings a soft radiance to every detail."],
              ["02", "Finished with care", "Polish, texture, and proportion are balanced by hand."],
              ["03", "Yours for years", "A timeless form designed to live in your everyday rotation."],
            ].map(([number, title, text]) => (
              <div key={number} className="border-t border-champagne/50 pt-5">
                <p className="text-[0.58rem] uppercase tracking-[0.22em] text-champagne">{number}</p>
                <h3 className="mt-3 font-serif text-2xl text-ink">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:py-24">
        <SectionHeading
          eyebrow="Continue the edit"
          title="You may also like"
          action={<ArrowLink href={`/collection/${product.category}`}>More {category.name.toLowerCase()}</ArrowLink>}
        />
        <div className="mt-10">
          <ProductGrid products={relatedProducts} columns={3} />
        </div>
      </section>
    </main>
  );
}

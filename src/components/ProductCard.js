import Image from "next/image";
import Link from "next/link";
import { getCategory } from "@/data/products";
import { formatPrice } from "@/lib/format";

export default function ProductCard({ product, priority = false }) {
  const category = getCategory(product.category);

  return (
    <article className="group min-w-0">
      <Link href={`/product/${product.slug}`} className="block min-w-0">
        <div className="relative aspect-[4/5] overflow-hidden bg-cream">
          <Image
            src={product.image}
            alt={product.imageAlt || product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
        </div>
        <div className="mt-4 flex flex-col gap-2 sm:mt-5 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
          <div className="min-w-0">
            <p className="text-[0.58rem] uppercase tracking-[0.2em] text-champagne-dark">
              {category?.name}
            </p>
            <h3 className="mt-2 font-serif text-xl leading-tight text-ink sm:text-2xl">
              {product.name}
            </h3>
          </div>
          <p className="shrink-0 text-xs tracking-wide text-ink sm:pt-1">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
    </article>
  );
}

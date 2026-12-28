import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

export default function ProductCard({ product, priority = false, sizes }) {
  return (
    <article className="group min-w-0">
      <Link
        href={`/product/${product.slug}`}
        className="block min-w-0 focus-visible:outline-offset-4"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-cream">
          <Image
            src={product.image}
            alt={product.imageAlt || product.name}
            fill
            priority={priority}
            sizes={
              sizes ||
              "(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            }
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>

        <div className="mt-4">
          <h3 className="font-serif text-base uppercase leading-[1.2] tracking-[0.03em] text-ink transition-colors group-hover:text-champagne-dark sm:text-lg">
            {product.name}
          </h3>
          <p className="mt-1 text-[0.7rem] leading-5 text-muted">
            {product.material}
          </p>
          <p className="mt-1.5 font-serif text-base font-medium tracking-wide text-ink sm:text-lg">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
    </article>
  );
}

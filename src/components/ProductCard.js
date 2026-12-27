import Image from "next/image";
import Link from "next/link";
import { getCategory } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { ArrowUpRight } from "./Icons";

export default function ProductCard({ product, priority = false }) {
  const category = getCategory(product.category);

  return (
    <article className="group min-w-0">
      <Link href={`/product/${product.slug}`} className="block min-w-0 focus-visible:outline-offset-4">
        <div className="relative aspect-[4/5] overflow-hidden bg-cream">
          <Image
            src={product.image}
            alt={product.imageAlt || product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-between bg-ivory/90 px-3 py-2 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:px-4 sm:py-3">
            <span className="text-[0.54rem] uppercase tracking-[0.16em] text-ink sm:text-[0.58rem]">View piece</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-champagne-dark" />
          </div>
        </div>
        <div className="mt-4 border-b border-line/70 pb-4 sm:mt-5 sm:pb-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
            <div className="min-w-0">
              <p className="text-[0.52rem] uppercase tracking-[0.18em] text-champagne-dark sm:text-[0.56rem]">
                {category?.name}
              </p>
              <h3 className="mt-2 font-serif text-lg leading-[1.1] text-ink sm:text-2xl">{product.name}</h3>
            </div>
            <p className="shrink-0 text-[0.68rem] tracking-wide text-ink sm:pt-1 sm:text-xs">{formatPrice(product.price)}</p>
          </div>
          <p className="mt-2 hidden max-w-xs text-xs leading-5 text-muted-dark sm:block">{product.shortDescription}</p>
        </div>
      </Link>
    </article>
  );
}

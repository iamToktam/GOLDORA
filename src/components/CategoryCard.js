import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./Icons";

export default function CategoryCard({ category, index = 0 }) {
  const href = category?.href || `/collection/${category?.slug || ""}`;
  const title = category?.title || category?.name || "Category";
  const image = category?.image || "/images/necklace-main.jpeg";
  const imageAlt = category?.imageAlt || `${title} collection`;
  const subtitle = category?.subtitle || category?.countLabel || "";

  return (
    <Link
      href={href}
      className="group relative block aspect-[3/4] overflow-hidden rounded-[8px] border border-line bg-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]"
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority={index === 0}
        className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105"
        sizes="(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) calc(50vw - 2rem), (max-width: 1439px) 25vw, 360px"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-5 text-ivory sm:p-6">
        <div className="flex min-w-0 flex-col gap-1">
          {subtitle ? (
            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-ivory/80 sm:text-[12px]">
              {subtitle}
            </span>
          ) : null}
          <h3 className="font-serif text-2xl font-normal uppercase leading-8 tracking-wide">
            {title}
          </h3>
        </div>

        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/60 text-ivory transition-colors duration-150 group-hover:bg-ivory group-hover:text-ink">
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

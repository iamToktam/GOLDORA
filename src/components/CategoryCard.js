import Link from "next/link";
import Image from "next/image";

export default function CategoryCard({ category, index = 0, variant = "paired" }) {
  const href = category?.href || `/collection/${category?.slug || ""}`;
  const title = category?.title || category?.name || "Category";
  const image = category?.image || "/images/necklace-main.jpeg";
  const subtitle = category?.subtitle || category?.countLabel || "";
  const isFeatured = variant === "featured";

  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden rounded-xl bg-[#EAE3D9] ring-1 ring-[#1E1A17]/10 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1A17] ${
        isFeatured
          ? "col-span-2 aspect-[16/10] sm:aspect-[21/9] lg:aspect-[24/9]"
          : "col-span-1 aspect-[3/4]"
      }`}
    >
      <Image
        src={image}
        alt={title}
        fill
        priority={index < 2}
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        sizes={
          isFeatured
            ? "(max-width: 1024px) 100vw, 90vw"
            : "(max-width: 1024px) 50vw, 45vw"
        }
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181411]/80 via-[#181411]/20 to-transparent" />

      <div
        className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 text-[#FAF7F2] ${
          isFeatured ? "p-5 sm:p-7" : "p-4 sm:p-5"
        }`}
      >
        <div className="flex flex-col gap-1">
          {subtitle ? (
            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#FAF7F2]/80">
              {subtitle}
            </span>
          ) : null}
          <h3
            className={`font-serif font-normal uppercase tracking-[0.04em] leading-none ${
              isFeatured ? "text-[28px] sm:text-[34px]" : "text-[22px] sm:text-[26px]"
            }`}
          >
            {title}
          </h3>
        </div>

        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#FAF7F2]/30 bg-[#FAF7F2]/10 text-[#FAF7F2] backdrop-blur-sm transition-colors duration-300 group-hover:bg-[#FAF7F2] group-hover:text-[#1E1A17]">
          <span
            aria-hidden="true"
            className="text-sm transition-transform duration-300 group-hover:translate-x-0.5"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

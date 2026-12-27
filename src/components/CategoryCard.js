import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./Icons";

export default function CategoryCard({ category, index = 0, variant = "paired" }) {
  const href = category?.href || `/collection/${category?.slug || ""}`;
  const title = category?.title || category?.name || "Category";
  const image = category?.image || "/images/necklace-main.jpeg";
  const imageAlt = category?.imageAlt || `${title} collection`;
  const subtitle = category?.subtitle || category?.countLabel || "";
  const isWide = variant === "featured" || variant === "wide";
  const aspectClass =
    variant === "featured"
      ? "aspect-[16/10]"
      : variant === "wide"
        ? "aspect-[16/9]"
        : "aspect-[3/4]";

  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden rounded-xl bg-[#EAE3D9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1A17] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2] ${
        isWide ? "col-span-2" : "col-span-1"
      } ${aspectClass}`}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority={index === 0}
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        sizes={
          isWide
            ? "(max-width: 640px) 100vw, (max-width: 1520px) 96vw, 1400px"
            : "(max-width: 640px) 50vw, (max-width: 1520px) 48vw, 700px"
        }
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181411]/80 via-[#181411]/20 to-transparent" />

      <div
        className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 text-[#FAF7F2] ${
          isWide ? "p-5" : "p-3 sm:p-4"
        }`}
      >
        <div className="flex min-w-0 flex-col gap-1">
          {subtitle ? (
            <span
              className={`font-medium uppercase tracking-[0.14em] text-[#FAF7F2]/80 ${
                isWide ? "text-[10px] tracking-[0.16em]" : "text-[9px]"
              }`}
            >
              {subtitle}
            </span>
          ) : null}
          <h3
            className={`font-serif font-normal uppercase leading-none tracking-[0.04em] ${
              isWide ? "text-[28px]" : "text-[20px] sm:text-[24px]"
            }`}
          >
            {title}
          </h3>
        </div>

        <span
          className={`inline-flex shrink-0 items-center justify-center rounded-full border border-[#FAF7F2]/30 bg-[#FAF7F2]/10 text-[#FAF7F2] backdrop-blur-sm transition-colors duration-300 group-hover:bg-[#FAF7F2] group-hover:text-[#1E1A17] ${
            isWide ? "h-9 w-9" : "h-8 w-8"
          }`}
        >
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

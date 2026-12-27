import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "./Icons";

export default function CategoryCard({ category, index }) {
  return (
    <Link
      href={`/collection/${category.slug}`}
      className="group relative block aspect-[3/4] overflow-hidden bg-cream focus-visible:outline-offset-[-4px]"
    >
      <Image
        src={category.image}
        alt={category.imageAlt}
        fill
        sizes="(max-width: 640px) 50vw, 25vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-5">
        <span className="text-[0.56rem] uppercase tracking-[0.22em] text-ivory/85">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/45 text-ivory opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-ivory sm:p-6">
        <div>
          <p className="text-[0.54rem] uppercase tracking-[0.22em] text-ivory/75">Explore</p>
          <h3 className="mt-2 font-serif text-2xl leading-none sm:text-3xl lg:text-4xl">{category.name}</h3>
        </div>
        <ArrowUpRight className="mb-1 h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "./Icons";

export default function CategoryCard({ category, index }) {
  return (
    <Link
      href={`/collection/${category.slug}`}
      className="group relative block aspect-[3/4] overflow-hidden bg-cream"
    >
      <Image
        src={category.image}
        alt={category.imageAlt}
        fill
        sizes="(max-width: 640px) 50vw, 25vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-ivory sm:p-6">
        <div>
          <p className="text-[0.58rem] uppercase tracking-[0.22em] text-ivory/90">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-2 font-serif text-xl sm:text-3xl">{category.name}</h3>
        </div>
        <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

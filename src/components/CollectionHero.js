import Image from "next/image";

export default function CollectionHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  children,
}) {
  return (
    <section className="border-b border-line bg-cream/55">
      <div className="mx-auto grid max-w-[1520px] lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-28 xl:px-24">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
            <p className="eyebrow text-champagne-dark">{eyebrow}</p>
          </div>
          <h1 className="mt-6 max-w-xl font-serif text-5xl leading-[0.96] tracking-[-0.045em] text-ink sm:text-6xl lg:text-7xl xl:text-8xl">
            {title}
          </h1>
          <p className="mt-7 max-w-md text-sm leading-7 text-muted-dark sm:text-base">{description}</p>
          {children ? <div className="mt-9">{children}</div> : null}
        </div>
        <div className="relative min-h-[440px] overflow-hidden bg-sand sm:min-h-[560px] lg:min-h-[680px]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-1000 ease-out hover:scale-[1.02]"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/55 to-transparent p-5 pt-16 text-ivory sm:p-7">
            <span className="text-[0.56rem] uppercase tracking-[0.22em] text-ivory/85">GOLDORA · The edit</span>
            <span aria-hidden="true" className="font-serif text-2xl italic text-ivory/90">Fine by nature</span>
          </div>
        </div>
      </div>
    </section>
  );
}

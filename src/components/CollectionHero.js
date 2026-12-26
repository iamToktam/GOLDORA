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
    <section className="border-b border-line bg-cream">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-champagne-dark">
            {eyebrow}
          </p>
          <h1 className="mt-5 max-w-xl font-serif text-5xl leading-[0.98] tracking-[-0.035em] text-ink sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted-dark">{description}</p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
        <div className="relative min-h-[420px] overflow-hidden bg-sand lg:min-h-[600px]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

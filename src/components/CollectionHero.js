import Image from "next/image";
import PhotoCollage from "./PhotoCollage";

export default function CollectionHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imagePosition = "center",
  imageAspect = "aspect-[4/4.3]",
  secondaryImage,
  secondaryImageAlt,
  secondaryImagePosition = "center",
  children,
}) {
  return (
    <section className="border-b border-line bg-ivory">
      <div className="shell grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:py-20">
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
            <p className="eyebrow text-champagne-dark">{eyebrow}</p>
          </div>
          <h1 className="mt-6 max-w-xl font-serif text-5xl uppercase leading-[0.94] tracking-[-0.025em] text-ink sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted-dark sm:text-base sm:leading-8">
            {description}
          </p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>

        {secondaryImage ? (
          <PhotoCollage
            primaryImage={image}
            primaryAlt={imageAlt}
            primaryPosition={imagePosition}
            secondaryImage={secondaryImage}
            secondaryAlt={secondaryImageAlt}
            secondaryPosition={secondaryImagePosition}
          />
        ) : (
          <div
            className={`relative w-full overflow-hidden rounded-tl-[100px] bg-cream sm:rounded-tl-[160px] lg:rounded-tl-[200px] ${imageAspect}`}
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              style={{ objectPosition: imagePosition }}
              className="object-cover transition-transform duration-1000 ease-out hover:scale-[1.02]"
            />
          </div>
        )}
      </div>
    </section>
  );
}

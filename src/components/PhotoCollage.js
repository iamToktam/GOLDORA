import Image from "next/image";

export default function PhotoCollage({
  primaryImage,
  primaryAlt,
  primaryPosition = "center",
  secondaryImage,
  secondaryAlt,
  secondaryPosition = "center",
}) {
  return (
    <div className="mx-auto grid w-full max-w-[520px] grid-cols-12 grid-rows-6 items-center">
      <Image
        src={primaryImage}
        alt={primaryAlt}
        width={600}
        height={800}
        priority
        sizes="(max-width: 639px) 60vw, 350px"
        style={{ objectPosition: primaryPosition }}
        className="col-start-5 col-end-13 row-start-1 row-end-5 z-0 aspect-[3/4] h-auto w-full rounded-[44px] border border-line object-cover"
      />
      <Image
        src={secondaryImage}
        alt={secondaryAlt}
        width={600}
        height={800}
        sizes="(max-width: 639px) 60vw, 350px"
        style={{ objectPosition: secondaryPosition }}
        className="col-start-1 col-end-9 row-start-3 row-end-7 z-10 aspect-[3/4] h-auto w-full rounded-[44px] border-4 border-ivory object-cover"
      />
    </div>
  );
}

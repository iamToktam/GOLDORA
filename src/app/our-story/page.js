import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Our Story",
  description:
    "Discover the GOLDORA story: warm 18k gold, considered proportion, and pieces crafted to hold meaningful moments for generations.",
  path: "/our-story",
  image: "/images/our-story-gifting.webp",
  imageAlt:
    "GOLDORA gift boxes, ribbons, and fine jewelry arranged in warm travertine light",
});

const pillars = [
  {
    label: "Material Integrity",
    title: "Recycled 18k Gold",
    text: "We work with certified recycled 18k solid gold—never plated, never hollow—so every piece retains its warm luster for generations.",
  },
  {
    label: "Human Touch",
    title: "Bespoke Proportion",
    text: "From hand-engraved initials to custom chain lengths, our master jewelers tailor each keepsake to your exact story and fit.",
  },
  {
    label: "Lifelong Care",
    title: "Heirloom Service",
    text: "Complimentary ultrasonic cleaning, clasp inspections, and re-polishing ensure your GOLDORA pieces age gracefully beside you.",
  },
];

export default function OurStoryPage() {
  return (
    <main className="bg-ivory">
      <section className="border-b border-line bg-travertine">
        <div className="shell py-20 text-center sm:py-24 lg:py-28">
          <p className="eyebrow text-champagne-dark">
            Since 2018 · Atelier &amp; Heritage
          </p>
          <h1 className="mt-6 font-serif text-5xl uppercase leading-[0.95] tracking-[-0.035em] text-ink sm:text-7xl lg:text-[6.5rem]">
            Our Story
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-dark sm:text-lg">
            Gold, made personal—crafted with restraint, warmth, and the
            enduring touch of the human hand.
          </p>
        </div>
      </section>

      <section className="shell py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <h2 className="font-serif text-4xl uppercase leading-[0.98] tracking-[-0.025em] text-champagne-dark sm:text-5xl">
              Crafted to endure
            </h2>
            <div className="space-y-5 text-sm leading-7 text-ink sm:text-base sm:leading-8">
              <p>
                GOLDORA began with a simple conviction: fine jewelry should
                hold more than a passing season. We bring together warm 18k
                solid gold, considered proportion, and the quiet discipline of
                the atelier to create pieces that feel personal from the very
                first wear.
              </p>
              <p className="text-muted-dark">
                Every silhouette is shaped in small batches—hand-finished
                clasps, softly chamfered edges, and balanced weights designed
                to move naturally with you through everyday rituals and
                lifelong milestones.
              </p>
            </div>
            <div>
              <Link href="/customize" className="btn btn-primary">
                <span>Step into the atelier</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-cream">
                <Image
                  src="/images/our-story-gifting.webp"
                  alt="GOLDORA gift boxes, ribbons, and fine jewelry arranged in warm travertine light"
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 text-sm leading-6 text-muted-dark">
                Considered presentation, made personal—down to the final
                detail.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cream/40">
        <div className="shell py-20 sm:py-24">
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-champagne-dark">Our Standards</p>
              <h2 className="mt-3 font-serif text-4xl uppercase leading-none text-ink sm:text-5xl">
                The GOLDORA Promise
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-dark">
              Three quiet commitments that guide every piece leaving our
              bench.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className="flex h-full flex-col gap-4 rounded-lg border border-line bg-ivory p-8"
              >
                <div>
                  <p className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-champagne-dark">
                    {String(index + 1).padStart(2, "0")} · {pillar.label}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl text-ink">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-sm leading-7 text-muted-dark">
                  {pillar.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative aspect-video overflow-hidden rounded-lg border border-line bg-cream lg:col-span-7">
            <Image
              src="/images/our-story-jewelry.webp"
              alt="Layered gold necklaces and earrings displayed on a jewelry bust in warm sunlight"
              fill
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="object-cover object-center"
            />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="eyebrow text-champagne-dark">The GOLDORA Touch</p>
            <h2 className="font-serif text-4xl uppercase leading-[0.98] text-ink sm:text-5xl">
              Made for your milestones
            </h2>
            <p className="text-sm leading-7 text-muted-dark sm:text-base sm:leading-8">
              Whether you are marking an anniversary, choosing a meaningful
              gift, or designing a one-of-a-kind bracelet, our atelier invites
              you to slow down and craft something unmistakably yours.
            </p>
            <div>
              <Link href="/customize" className="btn btn-primary">
                <span>Design your keepsake</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

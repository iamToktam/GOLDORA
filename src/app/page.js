import Image from "next/image";
import ArrowLink from "@/components/ArrowLink";
import CategoryCard from "@/components/CategoryCard";
import ProductGrid from "@/components/ProductGrid";
import SectionHeading from "@/components/SectionHeading";
import { categories, products } from "@/data/products";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Fine Jewelry, Made Personal",
  description:
    "Discover GOLDORA fine gold jewelry, considered collections, and personalized pieces made for meaningful everyday moments.",
  path: "/",
  image: "/images/og-goldora.jpg",
  imageAlt: "Editorial GOLDORA portrait styled with layered gold jewelry",
});

const principles = [
  { number: "01", title: "Gold, considered", text: "Warm tones and fine details, chosen with intention." },
  { number: "02", title: "Made personal", text: "Pieces with room for your story and your style." },
  { number: "03", title: "Kept close", text: "Quiet craftsmanship for jewelry that stays with you." },
];

export default function HomePage() {
  const featuredProducts = products.slice(0, 4);

  return (
    <main className="overflow-hidden">
      <section className="border-b border-line bg-cream">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[0.92fr_1.08fr]">
          <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-16 lg:py-24 xl:px-24">
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-champagne-dark">
              The GOLDORA campaign · 2026
            </p>
            <h1 className="mt-6 font-serif text-5xl leading-[0.92] tracking-[-0.045em] text-ink sm:text-7xl lg:text-[6.5rem] xl:text-[8rem]">
              Gold, made
              <br />
              <em className="font-normal text-champagne-dark">personal.</em>
            </h1>
            <p className="mt-7 max-w-md text-sm leading-7 text-muted-dark sm:text-base">
              Fine jewelry for the way you live, the people you love, and the moments worth keeping.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <ArrowLink href="/collection">Explore the collection</ArrowLink>
              <ArrowLink href="/customize" className="border-transparent">
                Discover the atelier
              </ArrowLink>
            </div>
          </div>

          <div className="relative min-h-[540px] overflow-hidden bg-sand sm:min-h-[650px] lg:min-h-[720px]">
            <Image
              src="/images/hero-campaign.webp"
              alt="Editorial portrait of a model wearing layered gold jewelry"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 54vw"
              className="object-cover object-center"
            />
            <div className="absolute bottom-6 left-6 border-l border-champagne bg-ink/75 px-4 py-3 text-ivory backdrop-blur-sm sm:bottom-8 sm:left-8">
              <p className="text-[0.58rem] uppercase tracking-[0.22em] text-ivory/90">The Aurelia edit</p>
              <p className="mt-1 font-serif text-xl">18k gold · light & form</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="GOLDORA principles" className="border-b border-line bg-ivory">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 sm:grid-cols-3">
          {principles.map((principle, index) => (
            <div
              key={principle.number}
              className={`px-6 py-7 sm:px-8 lg:px-12 ${
                index < principles.length - 1 ? "border-b border-line sm:border-b-0 sm:border-r" : ""
              }`}
            >
              <p className="text-[0.58rem] uppercase tracking-[0.22em] text-champagne-dark">{principle.number}</p>
              <h2 className="mt-2 font-serif text-2xl text-ink">{principle.title}</h2>
              <p className="mt-2 text-xs leading-5 text-muted-dark">{principle.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-24 lg:py-32">
        <SectionHeading
          eyebrow="Find your piece"
          title={<>The language of gold</>}
          description="Four ways to wear it. Each collection is an invitation to find the silhouette that feels most like you."
          action={<ArrowLink href="/collection">View all pieces</ArrowLink>}
        />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {categories.map((category, index) => (
            <CategoryCard key={category.slug} category={category} index={index} />
          ))}
        </div>
      </section>

      <section className="bg-cream/65">
        <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-24 lg:py-28">
          <SectionHeading
            eyebrow="The GOLDORA edit"
            title="The pieces we return to"
            description="A concise selection of forms, finishes, and details we love wearing on repeat."
            action={<ArrowLink href="/collection">Shop the full edit</ArrowLink>}
          />
          <div className="mt-12">
            <ProductGrid products={featuredProducts} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
        <div className="relative min-h-[520px] overflow-hidden bg-sand sm:min-h-[650px]">
          <Image
            src="/images/gift-editorial.webp"
            alt="Close-up of gold earrings, rings, and a chain necklace"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-16 lg:py-24 xl:px-24">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-champagne-dark">The art of giving</p>
          <h2 className="mt-5 max-w-lg font-serif text-5xl leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl">
            A gift that says it better than words.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted-dark">
            Choose a piece with a story already in it—or one that leaves room for a story of your own. Our gift guide helps you find the gesture, not just the glitter.
          </p>
          <div className="mt-8">
            <ArrowLink href="/journal/choosing-gold-jewelry-as-a-gift">Read the gift guide</ArrowLink>
          </div>
        </div>
      </section>

      <section id="story" className="scroll-mt-8 bg-ink text-ivory">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
          <div className="relative min-h-[520px] overflow-hidden bg-ink sm:min-h-[650px]">
            <Image
              src="/images/atelier-craft.webp"
              alt="Artisan carefully crafting a piece of gold jewelry by hand"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center opacity-90"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-16 lg:py-24 xl:px-24">
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-champagne">Our story</p>
            <h2 className="mt-5 font-serif text-5xl leading-[1.02] tracking-[-0.03em] sm:text-6xl">
              Made slowly.
              <br />
              <em className="font-normal text-champagne">Worn forever.</em>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-ivory/80">
              GOLDORA began with a simple idea: jewelry should hold more than a trend. We bring together warm gold, considered proportion, and the human touch of the atelier to make pieces that feel personal from the first wear.
            </p>
            <div className="mt-9 grid max-w-md grid-cols-3 gap-4 border-y border-ivory/15 py-6">
              <div>
                <p className="font-serif text-3xl text-champagne">18k</p>
                <p className="mt-1 text-[0.58rem] uppercase tracking-[0.16em] text-ivory/75">Fine gold</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-champagne">01</p>
                <p className="mt-1 text-[0.58rem] uppercase tracking-[0.16em] text-ivory/75">Of a kind</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-champagne">∞</p>
                <p className="mt-1 text-[0.58rem] uppercase tracking-[0.16em] text-ivory/75">By design</p>
              </div>
            </div>
            <div className="mt-8">
              <ArrowLink href="/customize" inverted>
                Step into the atelier
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-champagne/15">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-16 lg:py-24 xl:px-24">
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-champagne-dark">The bespoke atelier</p>
            <h2 className="mt-5 max-w-lg font-serif text-5xl leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl">
              Make it unmistakably yours.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-muted-dark">
              An initial, a stone, a shape that means something. Bespoke jewelry begins with a conversation and ends with a piece that could only belong to you.
            </p>
            <div className="mt-8">
              <ArrowLink href="/customize">Explore customization</ArrowLink>
            </div>
          </div>
          <div className="relative min-h-[480px] overflow-hidden bg-sand sm:min-h-[600px]">
            <Image
              src="/images/customization-portrait.webp"
              alt="Portrait styled with layered gold necklaces"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import ArrowLink from "@/components/ArrowLink";
import CollectionHero from "@/components/CollectionHero";
import { ArrowUpRight } from "@/components/Icons";
import SectionHeading from "@/components/SectionHeading";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Bespoke Jewelry Atelier",
  description:
    "Discover GOLDORA customization: design a bracelet or name necklace, then personalize an elegant gift box, engraving, and gift card.",
  path: "/customize",
  image: "/images/customization-portrait.webp",
  imageAlt: "GOLDORA atelier portrait styled with layered gold necklaces",
});

const steps = [
  {
    number: "01",
    title: "Tell us the story",
    text: "Begin with a person, a memory, or a feeling. The details that matter are often the simplest ones.",
  },
  {
    number: "02",
    title: "Shape the details",
    text: "Explore gold, stones, proportions, and the small markings that make a piece feel personal.",
  },
  {
    number: "03",
    title: "Make it yours",
    text: "Bring the concept into focus with the atelier and create a piece with a story only you could tell.",
  },
];

const materials = ["18k yellow gold", "Fine gemstones", "Freshwater pearls", "Hand engraving"];

export default function CustomizePage() {
  return (
    <main>
      <CollectionHero
        eyebrow="The GOLDORA atelier"
        title={
          <>
            Your story,
            <br />
            <em className="font-normal text-champagne-dark">in gold.</em>
          </>
        }
        description="Bespoke jewelry begins with a conversation. We bring together gold, form, and the details that make a piece unmistakably yours."
        image="/images/customization-portrait.webp"
        imageAlt="Editorial portrait styled with layered gold necklaces"
      >
        <ArrowLink href="/customize#process">Discover the process</ArrowLink>
      </CollectionHero>

      <section aria-label="Interactive jewelry designers" className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:py-24">
        <SectionHeading
          eyebrow="Interactive designers"
          title="Make it yours, visually."
          description="Explore two live 2D designers. Choose your details, see the piece take shape, and reset whenever you want a fresh start."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Link
            href="/customize/bracelet"
            className="group border border-line bg-cream/50 p-8 transition-colors hover:border-champagne sm:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="text-[0.62rem] uppercase tracking-[0.22em] text-champagne-dark">01 · Bracelets</p>
              <ArrowUpRight className="h-5 w-5 text-champagne-dark transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
            <h2 className="mt-6 font-serif text-4xl text-ink sm:text-5xl">Bracelet Designer</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-dark">
              Choose a chain, add hearts, stars, flowers, letters, and more. Reorder your charms and watch the preview update live.
            </p>
            <span className="mt-7 inline-block border-b border-champagne/60 pb-2 text-[0.65rem] uppercase tracking-[0.18em] text-ink transition-colors group-hover:text-champagne-dark">
              Open the bracelet designer
            </span>
          </Link>
          <Link
            href="/customize/name-necklace"
            className="group border border-line bg-cream/50 p-8 transition-colors hover:border-champagne sm:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="text-[0.62rem] uppercase tracking-[0.22em] text-champagne-dark">02 · Name necklaces</p>
              <ArrowUpRight className="h-5 w-5 text-champagne-dark transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
            <h2 className="mt-6 font-serif text-4xl text-ink sm:text-5xl">Name Necklace Designer</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-dark">
              Personalize a name pendant with your choice of plate, font, and gold finish. See every detail in a live 2D preview.
            </p>
            <span className="mt-7 inline-block border-b border-champagne/60 pb-2 text-[0.65rem] uppercase tracking-[0.18em] text-ink transition-colors group-hover:text-champagne-dark">
              Open the name necklace designer
            </span>
          </Link>
          <Link
            href="/customize/gift"
            className="group mt-2 flex flex-col gap-6 border border-champagne-dark bg-ink p-8 text-ivory transition-colors hover:border-champagne hover:bg-[#292c28] sm:flex-row sm:items-center sm:justify-between md:col-span-2"
          >
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.22em] text-champagne">03 · Gift packaging</p>
              <h2 className="mt-4 font-serif text-4xl text-ivory sm:text-5xl">A gift, made personal.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-ivory/80">
                Carry your customized jewelry into an elegant box with lid engraving and a personal gift card. Follow each step and review the complete package.
              </p>
            </div>
            <span className="flex shrink-0 items-center gap-3 border-b border-champagne/60 pb-2 text-[0.65rem] uppercase tracking-[0.18em] text-ivory transition-colors group-hover:text-ivory">
              Open gift packaging
              <ArrowUpRight className="h-5 w-5 text-champagne transition-transform group-hover:text-ivory group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      <section id="process" className="scroll-mt-8 mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:py-24">
        <SectionHeading
          eyebrow="A personal process"
          title="From a feeling to a keepsake."
          description="Our bespoke approach is unhurried and collaborative. There is no single right way to begin—only the details that matter to you."
        />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="border-t border-champagne/60 pt-6">
              <p className="text-[0.62rem] uppercase tracking-[0.22em] text-champagne-dark">{step.number}</p>
              <h2 className="mt-4 font-serif text-3xl text-ink">{step.title}</h2>
              <p className="mt-4 text-sm leading-7 text-muted-dark">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink text-ivory">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
          <div className="px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-champagne">The palette</p>
            <h2 className="mt-5 max-w-md font-serif text-5xl leading-[1.02] text-ivory sm:text-6xl">
              A few ways to make it personal.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-ivory/80">
              The atelier is a place for possibilities, not prescriptions. These are the starting points we return to when shaping a one-of-a-kind piece.
            </p>
            <ul className="mt-8 grid max-w-md grid-cols-2 gap-x-5 gap-y-4 border-y border-ivory/15 py-6 text-xs leading-5 text-ivory/85">
              {materials.map((material) => (
                <li key={material} className="flex items-center gap-3">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-champagne" />
                  {material}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ArrowLink href="/collection" inverted>Explore ready-to-wear pieces</ArrowLink>
            </div>
          </div>
          <div className="relative min-h-[460px] overflow-hidden bg-sand sm:min-h-[600px]">
            <Image
              src="/images/atelier-wide.webp"
              alt="Jeweler working carefully at a gold workshop bench"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center opacity-90"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:py-24">
        <div className="grid gap-8 border-t border-line pt-10 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-champagne-dark">By appointment</p>
            <h2 className="mt-4 max-w-lg font-serif text-4xl leading-tight text-ink sm:text-5xl">A consultation, not a transaction.</h2>
          </div>
          <div>
            <p className="max-w-md text-sm leading-7 text-muted-dark">
              The bespoke experience is designed around a personal conversation. In the meantime, explore the ready-to-wear edit or read our guide to choosing a meaningful gold jewelry gift.
            </p>
            <div className="mt-6 flex flex-wrap gap-6">
              <ArrowLink href="/journal/choosing-gold-jewelry-as-a-gift">Read the gift guide</ArrowLink>
              <ArrowLink href="/collection">View the collection</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

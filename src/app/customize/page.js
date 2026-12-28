import Image from "next/image";
import Link from "next/link";
import ArrowLink from "@/components/ArrowLink";
import CollectionHero from "@/components/CollectionHero";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import CharmShape from "@/components/customization/CharmShape";
import PendantShape from "@/components/customization/PendantShape";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Bespoke Jewelry Atelier",
  description:
    "Discover GOLDORA customization: design a bracelet or name necklace, then personalize an elegant gift box, engraving, and gift card.",
  path: "/customize",
  image: "/images/customization-hero.webp",
  imageAlt:
    "Gold necklace, earrings, bracelet, and ring displayed on a jewelry bust in a sunlit atelier",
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

const materials = [
  "18k yellow gold",
  "Fine gemstones",
  "Freshwater pearls",
  "Hand engraving",
];

export default function CustomizePage() {
  return (
    <main className="bg-ivory">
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
        image="/images/customization-hero.webp"
        imageAlt="Gold necklace, earrings, bracelet, and ring displayed on a jewelry bust in a sunlit atelier"
        imagePosition="35% center"
      >
        <Link href="/customize#process" className="btn btn-primary">
          <span>Discover the process</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CollectionHero>

      <section
        aria-label="Interactive jewelry designers"
        className="shell section-space"
      >
        <div className="reveal max-w-3xl">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
            <p className="eyebrow text-champagne-dark">Interactive designers</p>
          </div>
          <h2 className="editorial-display mt-5 text-5xl sm:text-7xl lg:text-[5.5rem]">
            Make It Yours
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-muted-dark sm:text-base">
            Explore two live 2D designers. Choose your details, see the piece
            take shape, and reset whenever you want a fresh start.
          </p>
        </div>

        <div className="reveal mt-12 grid gap-5 md:grid-cols-2">
          <Link
            href="/customize/bracelet"
            className="group relative overflow-hidden border border-line bg-cream/45 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-champagne hover:bg-cream sm:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="eyebrow text-champagne-dark">01 · Bracelets</p>
              <ArrowUpRight className="h-5 w-5 text-champagne-dark transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
            <div className="mt-8 flex items-end justify-between gap-4">
              <div>
                <h3 className="font-serif text-3xl uppercase leading-none text-ink sm:text-4xl">
                  Bracelet Designer
                </h3>
                <p className="mt-5 max-w-md text-sm leading-7 text-muted-dark">
                  Choose a chain, add hearts, stars, flowers, letters, and more.
                  Reorder your charms and watch the preview update live.
                </p>
              </div>
              <svg
                viewBox="-40 -40 80 80"
                aria-hidden="true"
                className="h-20 w-20 shrink-0 opacity-75 transition-transform duration-500 group-hover:rotate-6 sm:h-24 sm:w-24"
              >
                <path
                  d="M-28-5C-28 25 28 25 28-5"
                  fill="none"
                  stroke="#a78657"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <g transform="translate(0 19) scale(0.55)">
                  <CharmShape shape="heart" color="#a78657" />
                </g>
              </svg>
            </div>
            <span className="mt-8 inline-flex min-h-11 items-center border-b border-champagne/60 pb-2 text-[0.65rem] uppercase tracking-[0.18em] text-ink transition-colors group-hover:text-champagne-dark">
              Open the bracelet designer
            </span>
          </Link>

          <Link
            href="/customize/name-necklace"
            className="group relative overflow-hidden border border-line bg-cream/45 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-champagne hover:bg-cream sm:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="eyebrow text-champagne-dark">02 · Name necklaces</p>
              <ArrowUpRight className="h-5 w-5 text-champagne-dark transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
            <div className="mt-8 flex items-end justify-between gap-4">
              <div>
                <h3 className="font-serif text-3xl uppercase leading-none text-ink sm:text-4xl">
                  Name Necklace Designer
                </h3>
                <p className="mt-5 max-w-md text-sm leading-7 text-muted-dark">
                  Personalize a name pendant with your choice of plate, font,
                  and gold finish. See every detail in a live 2D preview.
                </p>
              </div>
              <svg
                viewBox="-45 -45 90 90"
                aria-hidden="true"
                className="h-20 w-20 shrink-0 opacity-75 transition-transform duration-500 group-hover:rotate-6 sm:h-24 sm:w-24"
              >
                <path
                  d="M-28-25C-28 18 28 18 28-25"
                  fill="none"
                  stroke="#a78657"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <g transform="translate(0 20) scale(0.3)">
                  <PendantShape shape="rectangle" color="#c3a36d" />
                </g>
              </svg>
            </div>
            <span className="mt-8 inline-flex min-h-11 items-center border-b border-champagne/60 pb-2 text-[0.65rem] uppercase tracking-[0.18em] text-ink transition-colors group-hover:text-champagne-dark">
              Open the name necklace designer
            </span>
          </Link>

          <Link
            href="/customize/gift"
            className="group flex flex-col gap-7 bg-stone p-7 text-ink transition-all duration-300 hover:-translate-y-1 sm:flex-row sm:items-center sm:justify-between sm:p-10 md:col-span-2"
          >
            <div>
              <p className="eyebrow text-champagne-dark">03 · Gift packaging</p>
              <h3 className="mt-4 font-serif text-4xl uppercase tracking-[-0.02em] text-ink sm:text-5xl">
                A gift, made personal.
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-ink/80">
                Carry your customized jewelry into an elegant box with lid
                engraving and a personal gift card. Follow each step and review
                the complete package.
              </p>
            </div>
            <span className="btn btn-primary shrink-0">
              <span>Open gift packaging</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </section>

      <section id="process" className="scroll-mt-24 border-y border-line bg-cream/40">
        <div className="shell section-space">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-champagne" />
              <p className="eyebrow text-champagne-dark">A personal process</p>
            </div>
            <h2 className="editorial-display mt-5 text-5xl sm:text-7xl lg:text-[5rem]">
              From a Feeling to a Keepsake
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-muted-dark sm:text-base">
              Our bespoke approach is unhurried and collaborative. There is no
              single right way to begin—only the details that matter to you.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="border-t border-champagne/60 pt-6">
                <p className="text-[0.62rem] uppercase tracking-[0.22em] text-champagne-dark">
                  {step.number}
                </p>
                <h3 className="mt-4 font-serif text-3xl text-ink">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted-dark">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-ivory">
        <div className="mx-auto grid max-w-[1520px] lg:grid-cols-2">
          <div className="px-6 py-16 sm:px-10 lg:px-16 lg:py-24 xl:px-24">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-champagne" />
              <p className="eyebrow text-champagne">The palette</p>
            </div>
            <h2 className="mt-6 max-w-md font-serif text-5xl uppercase leading-[0.98] tracking-[-0.025em] text-ivory sm:text-6xl">
              A few ways to make it personal.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-ivory/75">
              The atelier is a place for possibilities, not prescriptions. These
              are the starting points we return to when shaping a one-of-a-kind
              piece.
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
              <Link href="/collection" className="btn btn-inverted">
                <span>Explore ready-to-wear</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
          <div className="relative min-h-[460px] overflow-hidden bg-sand sm:min-h-[600px]">
            <Image
              src="/images/atelier-craft.png"
              alt="Jeweler working carefully at a gold workshop bench"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover object-center opacity-90"
            />
          </div>
        </div>
      </section>

      <section className="shell section-space">
        <div className="grid gap-8 border-t border-line pt-10 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <p className="eyebrow text-champagne-dark">By appointment</p>
            <h2 className="mt-4 max-w-lg font-serif text-4xl uppercase leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl">
              A consultation, not a transaction.
            </h2>
          </div>
          <div>
            <p className="max-w-md text-sm leading-7 text-muted-dark">
              The bespoke experience is designed around a personal conversation.
              In the meantime, explore the ready-to-wear edit or read our guide
              to choosing a meaningful gold jewelry gift.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <ArrowLink href="/journal/choosing-gold-jewelry-as-a-gift">
                Read the gift guide
              </ArrowLink>
              <ArrowLink href="/collection">View the collection</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
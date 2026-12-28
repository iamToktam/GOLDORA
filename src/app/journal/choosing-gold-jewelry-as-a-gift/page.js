import Link from "next/link";
import ArrowLink from "@/components/ArrowLink";
import Breadcrumb from "@/components/Breadcrumb";
import CollectionHero from "@/components/CollectionHero";
import { ArrowRight } from "@/components/Icons";
import StructuredData from "@/components/StructuredData";
import { products } from "@/data/products";
import { createPageMetadata } from "@/lib/seo";
import {
  articleStructuredData,
  breadcrumbStructuredData,
} from "@/lib/structured-data";

const giftGuidePath = "/journal/choosing-gold-jewelry-as-a-gift";
const giftGuideImage = "/images/journal-gift-guide.webp";
const giftGuideImageAlt =
  "Gold jewelry arranged in an open gift box with a pouch and card";
const giftGuideSecondaryImage = "/images/journal-gift-ribbon.webp";
const giftGuideSecondaryImageAlt =
  "Gold necklace and bracelet beside a cream gift box with a bronze ribbon and pine";
const featuredGiftProduct =
  products.find((product) => product.category === "necklaces") || products[0];
const giftGuideDescription =
  "A considered GOLDORA guide to choosing gold jewelry as a gift, from gold karats and meaningful styles to simple care tips.";
const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Gift guide", path: giftGuidePath },
];

export const metadata = createPageMetadata({
  title: "Gold Jewelry Gift Guide",
  description: giftGuideDescription,
  path: giftGuidePath,
  image: giftGuideImage,
  imageAlt: giftGuideImageAlt,
});

const articleData = articleStructuredData({
  title: "Choosing Gold Jewelry as a Gift",
  description: giftGuideDescription,
  path: giftGuidePath,
  image: giftGuideImage,
});

export default function GiftGuidePage() {
  return (
    <main className="bg-ivory">
      <StructuredData data={articleData} />
      <StructuredData data={breadcrumbStructuredData(breadcrumbItems)} />
      <div className="shell pt-4">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      <CollectionHero
        eyebrow="The GOLDORA journal · Gift guide"
        title={
          <>
            Choosing gold jewelry
            <br />
            <em className="font-normal text-champagne-dark">as a gift.</em>
          </>
        }
        description="A thoughtful guide to finding a piece with meaning, from the metal and the silhouette to the small details that make it personal."
        image={giftGuideImage}
        imageAlt={giftGuideImageAlt}
        imagePosition="40% center"
        secondaryImage={giftGuideSecondaryImage}
        secondaryImageAlt={giftGuideSecondaryImageAlt}
        secondaryImagePosition="65% center"
      >
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[0.62rem] uppercase tracking-[0.18em] text-muted-dark">
          <span>Gift guide</span>
          <span aria-hidden="true">·</span>
          <span>6 minute read</span>
        </div>
      </CollectionHero>

      <article id="gift-guide" className="shell section-space scroll-mt-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-champagne" />
              <p className="eyebrow text-champagne-dark">The art of giving</p>
            </div>
            <h2 className="mt-5 font-serif text-4xl uppercase leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl">
              Start with the person, not the price tag.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-dark">
              The best gold jewelry gift is not necessarily the most elaborate
              piece. It is the one that feels recognizably theirs: a chain they
              already reach for, a ring that suits their hands, or a pair of
              earrings that makes getting ready feel like an occasion.
            </p>
            <p className="mt-5 text-base leading-8 text-muted-dark">
              Begin with a few observations. Do they prefer fine, quiet pieces
              or something with a little more presence? Do they wear gold every
              day, or save it for special moments? The answer will lead you
              further than any trend list.
            </p>

            <h2
              id="gold-guide"
              className="mt-14 scroll-mt-24 font-serif text-4xl uppercase leading-tight tracking-[-0.02em] text-ink sm:text-5xl"
            >
              Gold is a language of its own.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-dark">
              Yellow gold has a warmth that feels instantly familiar. It can be
              polished to a soft glow or left with a gentle texture, making it
              as easy to wear with tailoring as it is with a simple dress. When
              choosing gold jewelry as a gift, consider the finish as much as
              the karat.
            </p>

            <div className="my-10 border-y border-line py-8">
              <blockquote className="font-serif text-3xl leading-tight tracking-[-0.02em] text-ink sm:text-4xl">
                “A meaningful gift is not about having the most. It is about
                choosing the right something.”
              </blockquote>
              <p className="mt-4 text-[0.62rem] uppercase tracking-[0.18em] text-champagne-dark">
                The GOLDORA perspective
              </p>
            </div>

            <h2 className="font-serif text-4xl uppercase leading-tight tracking-[-0.02em] text-ink sm:text-5xl">
              A little gold guide.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-dark">
              Karat refers to the purity of the gold. For fine jewelry, 18k is a
              rich, luxurious choice, while 14k offers a durable option for
              everyday wear. If you are unsure, a classic gold chain necklace or
              a simple pair of gold earrings is an approachable place to begin.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {[
                [
                  "18k",
                  "Rich color",
                  "A luxurious choice for statement pieces and special occasions.",
                ],
                [
                  "14k",
                  "Everyday durability",
                  "A practical option for a piece worn often.",
                ],
                [
                  "9k",
                  "Understated value",
                  "A lighter gold tone for a subtle everyday accent.",
                ],
              ].map(([karat, title, text]) => (
                <div key={karat} className="border-t border-champagne/50 pt-5">
                  <p className="font-serif text-3xl text-champagne-dark">
                    {karat}
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-ink">{title}</h3>
                  <p className="mt-2 text-xs leading-6 text-muted-dark">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            <h2 className="mt-14 font-serif text-4xl uppercase leading-tight tracking-[-0.02em] text-ink sm:text-5xl">
              Choose a feeling.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-dark">
              A gold ring can feel like a promise. A pendant can feel like a
              keepsake. Earrings can be the quiet confidence someone wears every
              day. Think about the moment you want the piece to accompany, then
              look for a shape that complements it.
            </p>
            <ul className="mt-7 space-y-4 text-sm leading-7 text-muted-dark">
              <li className="flex gap-4">
                <span className="text-champagne-dark">01</span>
                <span>
                  <strong className="font-medium text-ink">
                    For everyday ease:
                  </strong>{" "}
                  a fine Serein Bar Necklace or a pair of Nœud Knot Earrings.
                </span>
              </li>
              <li className="flex gap-4">
                <span className="text-champagne-dark">02</span>
                <span>
                  <strong className="font-medium text-ink">
                    For a special occasion:
                  </strong>{" "}
                  the sculptural Verdant Oval Pendant or Perle Drop Earrings.
                </span>
              </li>
              <li className="flex gap-4">
                <span className="text-champagne-dark">03</span>
                <span>
                  <strong className="font-medium text-ink">
                    For a personal gesture:
                  </strong>{" "}
                  a piece from the bespoke atelier, shaped around a detail that
                  matters to them.
                </span>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-6">
              <ArrowLink href="/collection/necklaces">
                Explore necklaces
              </ArrowLink>
              <ArrowLink href="/collection/earrings">Explore earrings</ArrowLink>
            </div>

            <h2
              id="care"
              className="mt-14 scroll-mt-24 font-serif text-4xl uppercase leading-tight tracking-[-0.02em] text-ink sm:text-5xl"
            >
              Keep it close, keep it glowing.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-dark">
              Gold jewelry is made to be lived in. Store each piece separately
              in a soft pouch or jewelry box, keep it away from perfume and
              household cleaners, and give it a gentle polish with a soft,
              lint-free cloth. A little care goes a long way toward preserving
              the finish.
            </p>
            <p className="mt-5 text-base leading-8 text-muted-dark">
              If a piece is meant to be worn every day, choose a comfortable
              clasp and a proportion that feels natural to them. The most
              beautiful gift is one they will not want to take off.
            </p>

            <h2 className="mt-14 font-serif text-4xl uppercase leading-tight tracking-[-0.02em] text-ink sm:text-5xl">
              The GOLDORA edit.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-dark">
              For a gift with a little more story, discover the{" "}
              <Link
                href={`/product/${featuredGiftProduct.slug}`}
                className="inline-flex min-h-11 items-center text-ink underline decoration-champagne/60 underline-offset-4 transition-colors hover:text-champagne-dark"
              >
                {featuredGiftProduct.name}
              </Link>
              , or explore the full collection to find a piece that feels like
              them.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/collection" className="btn btn-primary">
                <span>Shop the collection</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/customize" className="btn btn-secondary">
                <span>Create something personal</span>
              </Link>
            </div>
          </div>

          <aside className="h-fit border border-line bg-cream/55 p-7 lg:sticky lg:top-24">
            <p className="eyebrow text-champagne-dark">The short version</p>
            <ul className="mt-5 space-y-4 text-xs leading-6 text-muted-dark">
              <li>Choose a style that matches their everyday wardrobe.</li>
              <li>Consider 18k for richness, or 14k for daily wear.</li>
              <li>Look for a comfortable clasp and a finish they love.</li>
              <li>Make it personal with a detail only they would choose.</li>
            </ul>
            <div className="mt-7 border-t border-line pt-6">
              <Link href="/collection" className="btn btn-primary w-full">
                <span>Find their piece</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </main>
  );
}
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
  "زیور طلا در جعبه هدیه باز با کیسه و کارت";
const giftGuideSecondaryImage = "/images/journal-gift-ribbon.webp";
const giftGuideSecondaryImageAlt =
  "گردنبند و دستبند طلا کنار جعبه هدیه کرم با روبان برنزی و کاج";
const featuredGiftProduct =
  products.find((product) => product.category === "necklaces") || products[0];
const giftGuideDescription =
  "راهنمای سنجیده GOLDORA برای انتخاب زیور طلای هدیه، از عیار طلا و استایل‌های معنادار تا نکات ساده نگهداری.";
const breadcrumbItems = [
  { name: "خانه", href: "/" },
  { name: "راهنمای هدیه", path: giftGuidePath },
];

export const metadata = createPageMetadata({
  title: "راهنمای هدیه زیور طلا",
  description: giftGuideDescription,
  path: giftGuidePath,
  image: giftGuideImage,
  imageAlt: giftGuideImageAlt,
});

const articleData = articleStructuredData({
  title: "انتخاب زیور طلا به‌عنوان هدیه",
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
        eyebrow="مجله GOLDORA · راهنمای هدیه"
        title={
          <>
            انتخاب زیور طلا
            <br />
            <em className="font-normal text-champagne-dark">به‌عنوان هدیه.</em>
          </>
        }
        description="راهنمایی اندیشمندانه برای یافتن قطعه‌ای با معنا، از فلز و فرم تا جزئیات کوچکی که آن را شخصی می‌سازد."
        image={giftGuideImage}
        imageAlt={giftGuideImageAlt}
        imagePosition="40% center"
        secondaryImage={giftGuideSecondaryImage}
        secondaryImageAlt={giftGuideSecondaryImageAlt}
        secondaryImagePosition="65% center"
      >
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-muted-dark">
          <span>راهنمای هدیه</span>
          <span aria-hidden="true">·</span>
          <span>۶ دقیقه مطالعه</span>
        </div>
      </CollectionHero>

      <article id="gift-guide" className="shell section-space scroll-mt-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-champagne" />
              <p className="eyebrow text-champagne-dark">هنر هدیه دادن</p>
            </div>
            <h2 className="mt-5 font-serif text-ink section-title">
              از شخص شروع کنید، نه از برچسب قیمت.
            </h2>
            <p className="mt-6 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
              بهترین هدیه زیور طلا لزوماً پرزرق‌وبرق‌ترین قطعه نیست. آن است که کاملاً شبیه خودشان حس شود: زنجیری که همیشه به آن دست می‌زنند، انگشتری متناسب با دستشان، یا گوشواره‌ای که آماده شدن را به مناسبت تبدیل می‌کند.
            </p>
            <p className="mt-5 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
              با چند مشاهده شروع کنید. قطعات ظریف و آرام را ترجیح می‌دهند یا چیزی با حضور بیشتر؟ طلا را هر روز می‌پوشند یا برای لحظه‌های خاص نگه می‌دارند؟ پاسخ شما را از هر فهرست ترندی دورتر می‌برد.
            </p>

            <h2
              id="gold-guide"
              className="mt-14 scroll-mt-24 font-serif text-ink section-title"
            >
              طلا زبانی خاص خود دارد.
            </h2>
            <p className="mt-6 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
              طلای زرد گرمایی دارد که بلافاصله آشنا حس می‌شود. می‌توان آن را به درخشش نرم صیقل داد یا با بافتی ملایم رها کرد؛ با کت‌وشلوار و لباس ساده به یک اندازه پوشیدنی است. هنگام انتخاب زیور طلای هدیه، به پرداخت به اندازه عیار توجه کنید.
            </p>

            <div className="my-10 border-y border-line py-8">
              <blockquote className="font-serif text-ink section-title">
                «هدیه معنادار درباره داشتنِ بیشتر نیست؛ درباره انتخابِ درست است.»
              </blockquote>
              <p className="mt-4 text-[14px] text-champagne-dark">
                نگاه GOLDORA
              </p>
            </div>

            <h2 className="font-serif text-ink section-title">
              راهنمای کوچک طلا.
            </h2>
            <p className="mt-6 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
              عیار به خلوص طلا اشاره دارد. برای زیور ظریف، ۱۸ عیار انتخابی غنی و لوکس است و ۱۴ عیار گزینه‌ای بادوام برای استفاده روزمره فراهم می‌کند. اگر مطمئن نیستید، گردنبند زنجیری طلای کلاسیک یا جفت گوشواره طلای ساده نقطه شروع مناسبی است.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {[
                [
                  "18k",
                  "رنگ غنی",
                  "انتخابی لوکس برای قطعات شاخص و مناسبت‌های خاص.",
                ],
                [
                  "14k",
                  "دوام روزمره",
                  "گزینه‌ای کاربردی برای قطعه‌ای که زیاد می‌پوشید.",
                ],
                [
                  "9k",
                  "ارزش ظریف",
                  "رنگ طلای روشن‌تر برای جزئیات ظریف روزمره.",
                ],
              ].map(([karat, title, text]) => (
                <div key={karat} className="border-t border-champagne/50 pt-5">
                  <p dir="ltr" className="font-serif text-champagne-dark section-title">
                    {karat}
                  </p>
                  <h3 className="mt-2 font-serif text-ink card-title">{title}</h3>
                  <p className="mt-2 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            <h2 className="mt-14 font-serif text-ink section-title">
              یک حس را انتخاب کنید.
            </h2>
            <p className="mt-6 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
              انگشتر طلا می‌تواند مثل وعده باشد. آویز می‌تواند یادبود باشد. گوشواره می‌تواند نشانه‌ای آرام و شخصی باشد که هر روز همراه اوست. لحظه‌ای را تصور کنید که می‌خواهید قطعه همراهتان باشد، سپس فرمی را بیابید که آن را کامل کند.
            </p>
            <ul className="mt-7 space-y-4 text-sm leading-7 text-muted-dark">
              <li className="flex gap-4">
                <span className="text-champagne-dark">۰۱</span>
                <span>
                  <strong className="font-medium text-ink">
                    برای راحتی روزمره:
                  </strong>{" "}
                  گردنبند میله‌ای سرین یا جفت گوشواره گره نود.
                </span>
              </li>
              <li className="flex gap-4">
                <span className="text-champagne-dark">۰۲</span>
                <span>
                  <strong className="font-medium text-ink">
                    برای مناسبت خاص:
                  </strong>{" "}
                  آویز بیضی وردنت یا گوشواره آویز پرل.
                </span>
              </li>
              <li className="flex gap-4">
                <span className="text-champagne-dark">۰۳</span>
                <span>
                  <strong className="font-medium text-ink">
                    برای ژست شخصی:
                  </strong>{" "}
                  قطعه‌ای از آتلیه اختصاصی، شکل‌گرفته حول جزئیات مهم برای شما.
                </span>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-6">
              <ArrowLink href="/collection/necklaces">
                کشف گردنبندها
              </ArrowLink>
              <ArrowLink href="/collection/earrings">کشف گوشواره‌ها</ArrowLink>
            </div>

            <h2
              id="care"
              className="mt-14 scroll-mt-24 font-serif text-ink section-title"
            >
              نزدیک نگه دارید، درخشان نگه دارید.
            </h2>
            <p className="mt-6 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
              زیور طلا برای زندگی ساخته شده است. هر قطعه را جداگانه در کیسه نرم یا جعبه زیور نگه دارید، دور از عطر و پاک‌کننده‌های خانگی، و با پارچه نرم بدون پرز به‌آرامی صیقل دهید. مراقبت کوچک، راه زیادی برای حفظ درخشش قطعه است.
            </p>
            <p className="mt-5 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
              اگر قطعه را هر روز استفاده می‌کنید، قفل راحت و تناسبی را انتخاب کنید که پوشیدن آن طبیعی باشد. زیباترین هدیه آن است که هر روز همراه او بماند.
            </p>

            <h2 className="mt-14 font-serif text-ink section-title">
              برگزیده GOLDORA
            </h2>
            <p className="mt-6 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
              برای هدیه‌ای با داستان بیشتر،{" "}
              <Link
                href={`/product/${featuredGiftProduct.slug}`}
                className="inline-flex min-h-11 items-center text-ink underline decoration-champagne/60 underline-offset-4 transition-colors hover:text-champagne-dark"
              >
                {featuredGiftProduct.name}
              </Link>
              ، یا کل مجموعه را کاوش کنید تا قطعه‌ای شبیه آن بیابید.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/collection" className="btn btn-primary">
                <span>خرید از مجموعه</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/customize" className="btn btn-secondary">
                <span>چیزی شخصی بسازید</span>
              </Link>
            </div>
          </div>

          <aside className="h-fit border border-line bg-cream/55 p-7 lg:sticky lg:top-24">
            <p className="eyebrow text-champagne-dark">نسخه کوتاه</p>
            <ul className="mt-5 space-y-4 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
              <li>استایلی را انتخاب کنید که با کمد روزمره شما هماهنگ باشد.</li>
              <li>برای جلوه بیشتر، طلای ۱۸ عیار و برای استفاده روزمره، طلای ۱۴ عیار را انتخاب کنید.</li>
              <li>قفل راحت و پرداخت موردپسند خود را انتخاب کنید.</li>
              <li>با جزئیاتی که فقط برای شما معنا دارد، آن را شخصی کنید.</li>
            </ul>
            <div className="mt-7 border-t border-line pt-6">
              <Link href="/collection" className="btn btn-primary w-full">
                <span>قطعه موردعلاقه را بیابید</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </main>
  );
}
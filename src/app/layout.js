import { Vazirmatn } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import {
  createPageMetadata,
  defaultDescription,
  metadataBase,
} from "@/lib/seo";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500"],
  variable: "--font-vazir",
  display: "swap",
});

const demoCartProducts = ["necklaces", "rings"]
  .map((category) => products.find((product) => product.category === category))
  .filter(Boolean)
  .map(({ slug, name, category, price, image, imageAlt, material }) => ({
    slug,
    name,
    category,
    price,
    image,
    imageAlt,
    material,
  }));

const productCategories = Object.fromEntries(
  products.map(({ slug, category }) => [slug, category]),
);

const defaultMetadata = createPageMetadata({
  title: "زیورآلات ظریف، شخصی‌سازی‌شده",
  description: defaultDescription,
  path: "/",
});

export const metadata = {
  metadataBase,
  title: {
    default: "GOLDORA | زیورآلات ظریف، شخصی‌سازی‌شده",
    template: "%s | GOLDORA",
  },
  description: defaultMetadata.description,
  openGraph: defaultMetadata.openGraph,
  twitter: defaultMetadata.twitter,
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="bg-ivory text-ink antialiased">
        <div id="top" className="absolute inset-x-0 top-0 h-px" aria-hidden="true" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:border focus:border-ivory/40 focus:bg-ink focus:px-5 focus:py-3 focus:text-[14px] focus:text-ivory"
        >
          رفتن به محتوا
        </a>
        <Header
          demoCartProducts={demoCartProducts}
          productCategories={productCategories}
        />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}

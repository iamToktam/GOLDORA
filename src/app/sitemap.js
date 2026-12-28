export const dynamic = "force-static";

import { categories, products } from "@/data/products";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap() {
  const pages = [
    "/",
    "/our-story",
    "/contact",
    "/account",
    "/faq",
    "/collection",
    ...categories.map((category) => `/collection/${category.slug}`),
    ...products.map((product) => `/product/${product.slug}`),
    "/journal/choosing-gold-jewelry-as-a-gift",
    "/customize",
    "/customize/bracelet",
    "/customize/name-necklace",
    "/customize/gift",
  ];

  return pages.map((path) => ({
    url: absoluteUrl(path),
  }));
}

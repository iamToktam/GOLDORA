import { getCategory } from "@/data/products";
import { absoluteUrl } from "./seo";

export function breadcrumbStructuredData(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href || item.path),
    })),
  };
}

export function productStructuredData(product) {
  const category = getCategory(product.category);
  const productUrl = absoluteUrl(`/product/${product.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": productUrl,
    name: product.name,
    description: product.description,
    image: absoluteUrl(product.image),
    url: productUrl,
    category: category?.name,
    offers: {
      "@type": "Offer",
      price: product.price.toFixed(2),
      priceCurrency: "USD",
      url: productUrl,
    },
  };
}

export function articleStructuredData({ title, description, path, image }) {
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: absoluteUrl(image),
    url,
    mainEntityOfPage: url,
    publisher: {
      "@type": "Organization",
      name: "GOLDORA",
    },
  };
}

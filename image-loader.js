// Natural widths for the pre-generated static responsive images. Widths are
// generated below each source's natural width; larger requests use full WebP.
const sourceWidths = {
  "goldora-emblem": 512,
  "hero-campaign": 2636,
  "atelier-wide": 1024,
  "necklace-main": 1024,
  "ring-main": 1024,
  "earrings-main": 1024,
  "bracelet-main": 1024,
  "products/necklace-01": 1024,
  "products/necklace-02": 1024,
  "products/ring-01": 1024,
  "products/ring-02": 1024,
  "products/earrings-01": 1024,
  "products/earrings-02": 1024,
  "products/bracelet-01": 1024,
  "products/bracelet-02": 1024,
  "account-atelier": 1200,
  "collection-still-life": 864,
  "products/necklace-03": 1024,
  "products/necklace-04": 1024,
  "products/ring-03": 1024,
  "products/ring-04": 1024,
  "products/earrings-03": 1024,
  "products/earrings-04": 1024,
  "products/bracelet-03": 1024,
  "products/bracelet-04": 1024,
  "customization-hero": 1600,
  "atelier-craft": 1024,
  "our-story-gifting": 1152,
  "our-story-jewelry": 1600,
  "journal-gift-guide": 1600,
  "journal-gift-ribbon": 1200,
};

const responsiveWidths = [32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840];

function getResponsiveSource(src, width) {
  const stem = src.slice("/images/".length).replace(/\.[^.]+$/, "");
  const maxWidth = sourceWidths[stem];
  if (!maxWidth) return src;
  const fullWebp = src.replace(/\.(?:jpe?g|png)$/i, ".webp");
  if (width >= maxWidth || !responsiveWidths.includes(width)) {
    return fullWebp;
  }
  return `/images/responsive/${stem}-${width}w.webp`;
}

export default function imageLoader({ src, width }) {
  if (/^(?:https?:)?\/\//.test(src) || src.startsWith("data:")) {
    return src;
  }

  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
  const normalizedSrc = src.startsWith("/") ? src : `/${src}`;
  const responsiveSrc = normalizedSrc.startsWith("/images/")
    ? getResponsiveSource(normalizedSrc, width)
    : null;

  return `${basePath}${responsiveSrc || normalizedSrc}`;
}

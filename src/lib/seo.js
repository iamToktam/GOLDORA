export const siteName = "GOLDORA";
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const metadataBase = new URL(
  siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`,
);
export const defaultDescription =
  "GOLDORA با خلق زیورآلات ظریف و شخصی‌سازی‌شده، لحظات روزمره، هدایای معنادار و طراحی‌های منحصربه‌فرد را به تجربه‌ای گرم و ماندگار تبدیل می‌کند.";
export const defaultSocialImage = "/images/og-goldora.jpg";
export const defaultSocialImageAlt = "کمپین هنری GOLDORA با زیورآلات طلای ظریف";

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath.replace(/^\/+/, ""), metadataBase).toString();
}

export function createPageMetadata({
  title,
  description,
  path = "/",
  image = defaultSocialImage,
  imageAlt = defaultSocialImageAlt,
}) {
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;
  const canonicalUrl = absoluteUrl(path);
  const socialImageUrl = absoluteUrl(image);

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName,
      type: "website",
      images: [
        {
          url: socialImageUrl,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [socialImageUrl],
    },
  };
}

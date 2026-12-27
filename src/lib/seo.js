export const siteName = "GOLDORA";
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const metadataBase = new URL(
  siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`,
);
export const defaultDescription =
  "GOLDORA creates considered fine jewelry for everyday rituals, meaningful gifts, and pieces made personal.";
export const defaultSocialImage = "/images/og-goldora.jpg";
export const defaultSocialImageAlt = "GOLDORA fine jewelry editorial campaign";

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

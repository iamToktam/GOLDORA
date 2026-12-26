export const siteName = "GOLDORA";
// Local fallback for preview validation; set a public HTTPS origin before deployment.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const metadataBase = new URL(siteUrl);
export const defaultDescription =
  "GOLDORA creates considered fine jewelry for everyday rituals, meaningful gifts, and pieces made personal.";
export const defaultSocialImage = "/images/og-goldora.jpg";
export const defaultSocialImageAlt = "GOLDORA fine jewelry editorial campaign";

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, metadataBase).toString();
}

export function createPageMetadata({
  title,
  description,
  path = "/",
  image = defaultSocialImage,
  imageAlt = defaultSocialImageAlt,
}) {
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName,
      type: "website",
      images: [
        {
          url: image,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

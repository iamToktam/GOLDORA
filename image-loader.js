export default function imageLoader({ src }) {
  if (/^(?:https?:)?\/\//.test(src) || src.startsWith("data:")) {
    return src;
  }

  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
  const normalizedSrc = src.startsWith("/") ? src : `/${src}`;

  return `${basePath}${normalizedSrc}`;
}

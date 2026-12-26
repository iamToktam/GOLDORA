import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  createPageMetadata,
  defaultDescription,
  metadataBase,
} from "@/lib/seo";
import "./globals.css";

const defaultMetadata = createPageMetadata({
  title: "Fine Jewelry, Made Personal",
  description: defaultDescription,
  path: "/",
});

export const metadata = {
  metadataBase,
  title: {
    default: "GOLDORA | Fine jewelry, made personal",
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
    <html lang="en">
      <body className="bg-ivory text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-champagne focus:bg-ink focus:px-4 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.16em] focus:text-ivory"
        >
          Skip to content
        </a>
        <Header />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}

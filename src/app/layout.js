import { Bodoni_Moda, Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  createPageMetadata,
  defaultDescription,
  metadataBase,
} from "@/lib/seo";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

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
    <html
      lang="en"
      className={`${bodoniModa.variable} ${plusJakartaSans.variable}`}
    >
      <body className="bg-ivory text-ink antialiased">
        <div id="top" className="absolute inset-x-0 top-0 h-px" aria-hidden="true" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:border focus:border-ivory/40 focus:bg-ink focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.16em] focus:text-ivory"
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

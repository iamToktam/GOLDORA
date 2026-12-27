import ArrowLink from "@/components/ArrowLink";

export const metadata = {
  title: "Page Not Found",
  description: "The requested GOLDORA page could not be found. Return to the collection or homepage.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[70vh] items-center overflow-hidden bg-cream/45">
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 top-1/2 hidden -translate-y-1/2 font-serif text-[18rem] leading-none text-champagne/10 lg:block">404</div>
      <div className="shell relative py-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
            <p className="eyebrow text-champagne-dark">404 · A missing piece</p>
          </div>
          <h1 className="display-title mt-6 text-6xl text-ink sm:text-7xl lg:text-8xl">This page has slipped away.</h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted-dark sm:text-base sm:leading-8">
            Let us guide you back to the collection, where every piece is right where it belongs.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ArrowLink href="/collection" variant="primary">Explore the collection</ArrowLink>
            <ArrowLink href="/" variant="secondary">Return home</ArrowLink>
          </div>
        </div>
      </div>
    </main>
  );
}

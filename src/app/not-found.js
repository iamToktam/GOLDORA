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
    <main className="mx-auto flex min-h-[65vh] max-w-[1440px] flex-col items-start justify-center px-6 py-20 sm:px-10">
      <p className="text-[0.65rem] uppercase tracking-[0.24em] text-champagne-dark">404 · A missing piece</p>
      <h1 className="mt-5 max-w-2xl font-serif text-6xl leading-none tracking-[-0.04em] text-ink sm:text-7xl">
        This page has slipped away.
      </h1>
      <p className="mt-6 max-w-md text-sm leading-7 text-muted-dark">
        Let us guide you back to the collection, where every piece is right where it belongs.
      </p>
      <div className="mt-8 flex flex-wrap gap-6">
        <ArrowLink href="/collection">Explore the collection</ArrowLink>
        <ArrowLink href="/" className="border-transparent">Return home</ArrowLink>
      </div>
    </main>
  );
}

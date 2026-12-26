import Link from "next/link";

export default function DesignerShell({ eyebrow, title, description, children }) {
  return (
    <main className="bg-ivory">
      <div className="mx-auto max-w-[1440px] px-6 py-10 sm:px-10 sm:py-14 lg:py-16">
        <Link
          href="/customize"
          className="inline-flex min-h-11 items-center text-[0.62rem] uppercase tracking-[0.18em] text-muted-dark transition-colors hover:text-champagne-dark"
        >
          ← Back to the atelier
        </Link>
        <div className="mt-10 max-w-3xl border-b border-line pb-10">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-champagne-dark">
            {eyebrow}
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[0.98] tracking-[-0.035em] text-ink sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-dark">{description}</p>
        </div>
        {children}
      </div>
    </main>
  );
}

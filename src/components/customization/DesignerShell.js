import Link from "next/link";
import { ArrowLeft } from "@/components/Icons";

export default function DesignerShell({ eyebrow, title, description, children }) {
  return (
    <main className="bg-ivory">
      <div className="shell py-8 sm:py-12 lg:py-16">
        <div className="flex flex-col gap-4 border-b border-line pb-7 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/customize"
            className="inline-flex min-h-11 w-fit items-center gap-2 text-[0.62rem] uppercase tracking-[0.18em] text-muted-dark transition-colors hover:text-champagne-dark"
          >
            <ArrowLeft className="h-4 w-4" /> Back to the atelier
          </Link>
          <span className="w-fit border border-line px-3 py-2 text-[0.56rem] uppercase tracking-[0.16em] text-champagne-dark">Live 2D preview · Demo only</span>
        </div>
        <div className="mt-10 max-w-4xl border-b border-line pb-10 sm:mt-12">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
            <p className="eyebrow text-champagne-dark">{eyebrow}</p>
          </div>
          <h1 className="display-title mt-6 text-5xl text-ink sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-dark sm:text-base sm:leading-8">{description}</p>
        </div>
        {children}
      </div>
    </main>
  );
}

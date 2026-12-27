"use client";

import Link from "next/link";

export default function Error({ reset }) {
  return (
    <main className="shell flex min-h-[70vh] items-center py-20">
      <div className="max-w-2xl border border-line bg-cream/45 p-7 sm:p-10">
        <p className="eyebrow text-error" role="alert">Something interrupted the edit</p>
        <h1 className="mt-5 font-serif text-5xl leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl">Let us try that again.</h1>
        <p className="mt-5 max-w-md text-sm leading-7 text-muted-dark">
          The page could not be displayed. You can retry, or return to the collection and continue exploring.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button type="button" onClick={reset} className="btn btn-primary">Try again</button>
          <Link href="/collection" className="btn btn-secondary">View the collection</Link>
        </div>
      </div>
    </main>
  );
}

"use client";

import Link from "next/link";

export default function Error({ reset }) {
  return (
    <main className="shell flex min-h-[70vh] items-center py-20">
      <div className="max-w-2xl border border-line bg-cream/45 p-7 sm:p-10">
        <p className="eyebrow text-error" role="alert">برگزیده با اختلال مواجه شد</p>
        <h1 className="mt-5 font-serif text-5xl leading-[1.35] text-ink sm:text-6xl">بیایید دوباره تلاش کنیم.</h1>
        <p className="mt-5 max-w-md text-sm leading-7 text-muted-dark">
          صفحه نمایش داده نشد. دوباره تلاش کنید یا به مجموعه بازگردید و کاوش را ادامه دهید.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button type="button" onClick={reset} className="btn btn-primary">دوباره تلاش کنید</button>
          <Link href="/collection" className="btn btn-secondary">دیدن مجموعه</Link>
        </div>
      </div>
    </main>
  );
}

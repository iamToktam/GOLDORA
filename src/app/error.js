"use client";

import Link from "next/link";

export default function Error({ reset }) {
  return (
    <main className="shell flex min-h-[70vh] items-center py-20">
      <div className="max-w-2xl border border-line bg-cream/45 p-7 sm:p-10">
        <p className="eyebrow text-error" role="alert">برگزیده با اختلال مواجه شد</p>
        <h1 className="mt-5 font-serif text-ink hero-title">بیایید دوباره تلاش کنیم.</h1>
        <p className="mt-5 max-w-md text-muted-dark text-[15px] sm:text-base leading-[1.9]">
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

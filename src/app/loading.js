export default function Loading() {
  return (
    <main className="shell flex min-h-[70vh] flex-col justify-center py-20" role="status" aria-live="polite">
      <div className="max-w-xl">
        <p className="eyebrow text-champagne-dark">GOLDORA · برگزیده</p>
        <p className="mt-5 font-serif text-5xl text-ink sm:text-6xl">در حال آماده‌سازی مجموعه…</p>
        <p className="mt-5 text-sm leading-7 text-muted-dark">لحظه‌ای صبر کنید تا صفحه بعدی آماده شود.</p>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4" aria-hidden="true">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="aspect-[4/5] animate-pulse bg-cream" />
          ))}
        </div>
      </div>
    </main>
  );
}

export default function Loading() {
  return (
    <main className="shell flex min-h-[70vh] flex-col justify-center py-20" role="status" aria-live="polite">
      <div className="max-w-xl">
        <p className="eyebrow text-champagne-dark">GOLDORA · The edit</p>
        <p className="mt-5 font-serif text-5xl tracking-[-0.04em] text-ink sm:text-6xl">Curating the collection…</p>
        <p className="mt-5 text-sm leading-7 text-muted-dark">A moment while we prepare the next page.</p>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4" aria-hidden="true">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="aspect-[4/5] animate-pulse bg-cream" />
          ))}
        </div>
      </div>
    </main>
  );
}

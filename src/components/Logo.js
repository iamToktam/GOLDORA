import Link from "next/link";

export default function Logo({ className = "" }) {
  return (
    <Link
      href="/"
      aria-label="GOLDORA home"
      className={`group inline-flex min-h-11 flex-col items-start justify-center leading-none ${className}`}
    >
      <span className="font-serif text-[1.7rem] tracking-[0.22em] transition-opacity group-hover:opacity-75 sm:text-[1.85rem]">
        GOLDORA
      </span>
      <span className="mt-2 text-[0.5rem] uppercase tracking-[0.42em] opacity-70">
        Fine jewelry
      </span>
    </Link>
  );
}

import Link from "next/link";

export default function Logo({ className = "" }) {
  return (
    <Link
      href="/"
      aria-label="GOLDORA home"
      className={`inline-flex flex-col items-start leading-none ${className}`}
    >
      <span className="font-serif text-[1.65rem] tracking-[0.2em]">GOLDORA</span>
      <span className="mt-2 text-[0.52rem] uppercase tracking-[0.4em] opacity-60">
        Fine jewelry
      </span>
    </Link>
  );
}

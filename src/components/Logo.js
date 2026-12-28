import Link from "next/link";

export default function Logo({ className = "" }) {
  return (
    <Link
      href="/"
      aria-label="خانه GOLDORA"
      className={`group inline-flex min-h-11 flex-col items-start justify-center leading-none ${className}`}
    >
      <span className="font-serif text-[1.7rem] transition-opacity group-hover:opacity-75 sm:text-[1.85rem]">
        <span dir="ltr">GOLDORA</span>
      </span>
      <span className="mt-2 text-[0.5rem] opacity-70">
        زیورآلات ظریف
      </span>
    </Link>
  );
}

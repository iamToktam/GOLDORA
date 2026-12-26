"use client";

import Link from "next/link";
import { useCustomization } from "./CustomizationProvider";

export default function PackageGiftButton({ jewelryType }) {
  const { selectGiftJewelry } = useCustomization();

  return (
    <Link
      href="/customize/gift"
      onClick={() => selectGiftJewelry(jewelryType)}
      className="mt-4 flex min-h-11 w-full items-center justify-between border border-champagne px-4 py-3 text-[0.65rem] uppercase tracking-[0.18em] text-champagne-dark transition-colors hover:bg-champagne-dark hover:text-ivory"
    >
      Package this piece as a gift
      <span aria-hidden="true">→</span>
    </Link>
  );
}

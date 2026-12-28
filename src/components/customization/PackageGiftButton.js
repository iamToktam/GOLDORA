"use client";

import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import { useCustomization } from "./CustomizationProvider";

export default function PackageGiftButton({ jewelryType }) {
  const { selectGiftJewelry } = useCustomization();

  return (
    <Link
      href="/customize/gift"
      onClick={() => selectGiftJewelry(jewelryType)}
      className="mt-4 flex min-h-12 w-full items-center justify-between border border-champagne bg-champagne px-4 py-3 text-[0.65rem] text-ink transition-colors hover:bg-champagne-dark hover:text-ivory"
    >
      این قطعه را به‌صورت هدیه بسته‌بندی کنید
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

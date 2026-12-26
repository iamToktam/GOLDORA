import Link from "next/link";
import { getBraceletPrice, getCharmName, getNecklacePrice } from "@/lib/customization";
import { formatPrice } from "@/lib/format";
import CharmShape from "./CharmShape";
import PendantShape from "./PendantShape";

function BraceletIcon() {
  return (
    <svg viewBox="-40 -40 80 80" aria-hidden="true" className="mx-auto h-16 w-16">
      <path d="M-28-5C-28 25 28 25 28-5" fill="none" stroke="#b28e52" strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(0 19) scale(0.5)">
        <CharmShape shape="heart" color="#b28e52" />
      </g>
    </svg>
  );
}

function NecklaceIcon() {
  return (
    <svg viewBox="-40 -40 80 80" aria-hidden="true" className="mx-auto h-16 w-16">
      <path d="M-27-25C-27 18 27 18 27-25" fill="none" stroke="#b28e52" strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(0 20) scale(0.28)">
        <PendantShape shape="rectangle" color="#c5a46a" />
        <text x="0" y="7" textAnchor="middle" fill="#20221f" fontFamily="Georgia, serif" fontSize="22">NAME</text>
      </g>
    </svg>
  );
}

export default function GiftJewelryStep({ gift, bracelet, necklace, dispatch }) {
  const isNecklace = gift.jewelryType === "name-necklace";
  const jewelryPrice = isNecklace ? getNecklacePrice(necklace) : getBraceletPrice(bracelet);
  const jewelryDetails = isNecklace
    ? `${necklace.chain.name} · ${necklace.plate.name}${necklace.name.trim() ? ` · ${necklace.name.trim()}` : ""}`
    : `${bracelet.chain.name} · ${bracelet.charms.length ? bracelet.charms.map(getCharmName).join(", ") : "No charms yet"}`;

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          aria-pressed={!isNecklace}
          onClick={() => dispatch({ type: "selectJewelry", jewelryType: "bracelet" })}
          className={`border p-5 text-center transition-colors ${!isNecklace ? "border-champagne bg-champagne/10" : "border-line hover:border-champagne/60"}`}
        >
          <BraceletIcon />
          <span className="mt-3 block font-serif text-2xl text-ink">Bracelet</span>
          <span className="mt-1 block text-xs text-muted-dark">Your customized bracelet · {formatPrice(getBraceletPrice(bracelet))}</span>
          {!isNecklace ? <span className="mt-3 block text-[0.58rem] uppercase tracking-[0.16em] text-champagne-dark">Selected</span> : null}
        </button>
        <button
          type="button"
          aria-pressed={isNecklace}
          onClick={() => dispatch({ type: "selectJewelry", jewelryType: "name-necklace" })}
          className={`border p-5 text-center transition-colors ${isNecklace ? "border-champagne bg-champagne/10" : "border-line hover:border-champagne/60"}`}
        >
          <NecklaceIcon />
          <span className="mt-3 block font-serif text-2xl text-ink">Name necklace</span>
          <span className="mt-1 block text-xs text-muted-dark">Your customized necklace · {formatPrice(getNecklacePrice(necklace))}</span>
          {isNecklace ? <span className="mt-3 block text-[0.58rem] uppercase tracking-[0.16em] text-champagne-dark">Selected</span> : null}
        </button>
      </div>

      <div className="mt-6 border border-line bg-cream/40 p-5">
        <p className="text-[0.62rem] uppercase tracking-[0.2em] text-champagne-dark">Current design</p>
        <p className="mt-3 font-serif text-2xl text-ink">{isNecklace ? "Name Necklace" : "Bracelet"}</p>
        <p className="mt-2 text-sm leading-6 text-muted-dark">{jewelryDetails}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
          <span className="text-xs text-muted-dark">Jewelry subtotal <strong className="ml-2 font-normal text-ink">{formatPrice(jewelryPrice)}</strong></span>
          <Link
            href={isNecklace ? "/customize/name-necklace" : "/customize/bracelet"}
            className="inline-flex min-h-11 items-center border-b border-champagne/60 pb-1 text-[0.62rem] uppercase tracking-[0.16em] text-ink transition-colors hover:text-champagne-dark"
          >
            Edit {isNecklace ? "name necklace" : "bracelet"} design
          </Link>
        </div>
      </div>
      <p className="mt-4 text-xs leading-5 text-muted-dark">
        Your existing customization carries into this gift flow. Use the edit link to change its chain, charms, or pendant details.
      </p>
    </div>
  );
}

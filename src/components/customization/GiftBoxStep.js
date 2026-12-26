import { giftBoxColors, giftBoxStyles } from "@/data/gift";
import { formatPrice } from "@/lib/format";

function BoxThumbnail({ style, color }) {
  return (
    <svg viewBox="0 0 90 70" aria-hidden="true" className="mx-auto h-16 w-20">
      {style.id === "velvet" ? (
        <rect x="12" y="25" width="66" height="38" rx="7" fill={color.value} stroke="#20221f" strokeOpacity="0.18" />
      ) : (
        <path d="M12 25H78L70 63H20Z" fill={color.value} stroke="#20221f" strokeOpacity="0.18" />
      )}
      {style.id === "velvet" ? (
        <rect x="10" y="8" width="70" height="19" rx="6" fill={color.value} stroke="#20221f" strokeOpacity="0.18" />
      ) : (
        <path d="M10 8H80L74 27H16Z" fill={color.value} stroke="#20221f" strokeOpacity="0.18" />
      )}
      {style.id === "ribbon" ? <path d="M45 25V63" stroke="#faf8f3" strokeWidth="5" opacity="0.8" /> : null}
    </svg>
  );
}

export default function GiftBoxStep({ gift, dispatch }) {
  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-champagne-dark">Box style</legend>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {giftBoxStyles.map((style) => {
            const isSelected = gift.boxStyle.id === style.id;
            return (
              <button
                key={style.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => dispatch({ type: "selectBoxStyle", boxStyle: style })}
                className={`border p-4 text-center transition-colors ${isSelected ? "border-champagne bg-champagne/10" : "border-line hover:border-champagne/60"}`}
              >
                <BoxThumbnail style={style} color={gift.boxColor} />
                <span className="mt-3 block font-serif text-xl text-ink">{style.name}</span>
                <span className="mt-2 block text-xs leading-5 text-muted-dark">{style.description}</span>
                <span className="mt-2 block text-[0.62rem] text-muted-dark">+ {formatPrice(style.price)}</span>
                {isSelected ? <span className="mt-2 block text-[0.55rem] uppercase tracking-[0.14em] text-champagne-dark">Selected</span> : null}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-champagne-dark">Box color</legend>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {giftBoxColors.map((color) => {
            const isSelected = gift.boxColor.id === color.id;
            return (
              <button
                key={color.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => dispatch({ type: "selectBoxColor", boxColor: color })}
                className={`border p-3 text-left transition-colors ${isSelected ? "border-champagne bg-champagne/10" : "border-line hover:border-champagne/60"}`}
              >
                <span className="block h-9 w-9 rounded-full border border-ink/15" style={{ backgroundColor: color.value }} />
                <span className="mt-3 block text-xs text-ink">{color.name}</span>
                <span className="mt-1 block text-[0.58rem] text-muted-dark">{color.priceModifier ? `+ ${formatPrice(color.priceModifier)}` : "Included"}</span>
                {isSelected ? <span className="mt-2 block text-[0.55rem] uppercase tracking-[0.14em] text-champagne-dark">Selected</span> : null}
              </button>
            );
          })}
        </div>
      </fieldset>
      <p className="text-xs leading-5 text-muted-dark">The large package preview updates with your box style and color.</p>
    </div>
  );
}

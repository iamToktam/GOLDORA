import { BraceletArtwork } from "./BraceletPreview";
import { GiftCardArtwork } from "./GiftCardPreview";
import { NameNecklaceArtwork } from "./NameNecklacePreview";

export default function GiftPackagePreview({ gift, bracelet, necklace }) {
  const isNecklace = gift.jewelryType === "name-necklace";
  const isVelvet = gift.boxStyle.id === "velvet";
  const hasRibbon = gift.boxStyle.id === "ribbon";
  const engraving = gift.engraving.trim();
  const engravingText = engraving || "حکاکی شما";
  const engravingSize = engravingText.length > 18 ? 20 : engravingText.length > 12 ? 22 : 28;
  const ribbonColor = gift.boxColor.id === "ink" ? "#c5a46a" : "#faf8f3";
  const jewelryLabel = isNecklace ? "گردنبند اسمی" : "دستبند";

  return (
    <svg
      viewBox="0 0 800 600"
      className="h-auto w-full"
      role="img"
      aria-label={`پیش‌نمایش تعاملی بسته هدیه با ${jewelryLabel}، ${gift.boxStyle.name} به رنگ ${gift.boxColor.name}${engraving ? `، حکاکی‌شده ${engraving}` : ""}${gift.includeCard ? `، و ${gift.cardStyle.name} کارت هدیه` : "، بدون کارت هدیه"}`}
    >
      <rect width="800" height="600" fill="#f1eadf" />
      <text className="preview-caption preview-caption-gift" x="32" y="34" direction="rtl" textAnchor="end" fill="#62655e" fontFamily="Arial, sans-serif" fontSize="14" letterSpacing="0">
        بسته هدیه · پیش‌نمایش تعاملی دوبعدی
      </text>

      {gift.includeCard ? (
        <g transform="translate(565 250) rotate(5 100 125)">
          <GiftCardArtwork
            cardStyle={gift.cardStyle}
            recipient={gift.recipient}
            message={gift.message}
            thumbnail
          />
        </g>
      ) : (
        <g>
          <rect
            x="565"
            y="250"
            width="200"
            height="250"
            fill="none"
            stroke="#b8ad9d"
            strokeDasharray="5 7"
          />
          <text className="preview-caption preview-caption-gift" x="665" y="380" textAnchor="middle" textLength="160" lengthAdjust="spacingAndGlyphs" fill="#62655e" fontFamily="Arial, sans-serif" fontSize="14">
            بدون کارت هدیه
          </text>
        </g>
      )}

      {isVelvet ? (
        <rect x="120" y="250" width="380" height="250" rx="28" fill={gift.boxColor.value} stroke="#20221f" strokeOpacity="0.18" strokeWidth="2" />
      ) : (
        <path d="M120 250H500L470 500H150Z" fill={gift.boxColor.value} stroke="#20221f" strokeOpacity="0.18" strokeWidth="2" strokeLinejoin="round" />
      )}
      {isVelvet ? (
        <rect x="145" y="275" width="330" height="200" rx="18" fill={gift.boxColor.interiorValue} stroke="#20221f" strokeOpacity="0.12" />
      ) : (
        <path d="M145 275H475L450 465H170Z" fill={gift.boxColor.interiorValue} stroke="#20221f" strokeOpacity="0.12" strokeLinejoin="round" />
      )}

      {hasRibbon ? (
        <g fill={ribbonColor} stroke={ribbonColor} strokeLinejoin="round">
          <path d="M300 250V500" fill="none" strokeWidth="18" opacity="0.75" />
          <path d="M310 488C270 450 250 480 285 500C295 505 305 498 310 488Z" strokeWidth="2" />
          <path d="M310 488C350 450 370 480 335 500C325 505 315 498 310 488Z" strokeWidth="2" />
          <circle cx="310" cy="488" r="8" strokeWidth="2" />
        </g>
      ) : null}

      {isNecklace ? (
        <g transform="translate(172 235) scale(0.43)">
          <NameNecklaceArtwork
            chain={necklace.chain}
            plate={necklace.plate}
            name={necklace.name}
            font={necklace.font}
            gold={necklace.gold}
            idPrefix="gift-necklace"
            thumbnail
          />
        </g>
      ) : (
        <g transform="translate(130 260) scale(0.55)">
          <BraceletArtwork chain={bracelet.chain} charms={bracelet.charms} idPrefix="gift-bracelet" />
        </g>
      )}

      {isVelvet ? (
        <rect x="110" y="100" width="400" height="125" rx="24" fill={gift.boxColor.value} stroke="#20221f" strokeOpacity="0.18" strokeWidth="2" />
      ) : (
        <path d="M110 100H510L490 225H130Z" fill={gift.boxColor.value} stroke="#20221f" strokeOpacity="0.18" strokeWidth="2" strokeLinejoin="round" />
      )}
      <path d="M135 120H485L472 205H148Z" fill={gift.boxColor.interiorValue} opacity="0.35" />
      <text
        className="preview-engraving"
        x="310"
        y="165"
        textAnchor="middle"
        dominantBaseline="middle"
        fill={gift.boxColor.textValue}
        opacity={engraving ? 1 : 0.75}
        fontFamily={gift.engravingFont.family}
        fontSize={engravingSize}
        letterSpacing="0"
        textLength={engravingText.length > 16 ? 280 : undefined}
        lengthAdjust="spacingAndGlyphs"
      >
        {engravingText}
      </text>

      <text className="preview-caption preview-caption-gift" x="400" y="565" textAnchor="middle" fill="#62655e" fontFamily="Arial, sans-serif" fontSize="14">
        {gift.boxStyle.name} · {gift.boxColor.name} · {gift.includeCard ? gift.cardStyle.name : "بدون کارت هدیه"}
      </text>
    </svg>
  );
}

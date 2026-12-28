import { getChainStyle } from "@/lib/customization";
import PendantShape from "./PendantShape";

const NECKLACE_PATH = "M110 55C110 270 240 315 320 340C400 315 530 270 530 55";

export function NameNecklaceArtwork({
  chain,
  plate,
  name,
  font,
  gold,
  idPrefix = "necklace",
  thumbnail = false,
}) {
  const chainStyle = getChainStyle(chain);
  const gradientId = `${idPrefix}-chain-gold`;
  const hasName = Boolean(name.trim());
  const displayName = (hasName ? name.trim() : "نام شما").toUpperCase();
  const fontSize = !hasName
    ? 18
    : displayName.length > 9
      ? 15
      : displayName.length > 6
        ? 18
        : 22;
  const textLength = hasName && displayName.length > 6 ? plate.maxTextWidth : undefined;

  return (
    <g>
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={gold.value} stopOpacity="0.75" />
          <stop offset="50%" stopColor={gold.value} />
          <stop offset="100%" stopColor={gold.value} stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <path
        d={NECKLACE_PATH}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth={chainStyle.strokeWidth}
        strokeDasharray={chainStyle.dashArray}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={NECKLACE_PATH}
        fill="none"
        stroke="#fff7e6"
        strokeOpacity="0.4"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="320" cy="340" r="5" fill="#faf8f3" stroke={gold.value} strokeWidth="2" />
      <line x1="320" y1="345" x2="320" y2="365" stroke={gold.value} strokeWidth="3" />
      <g transform="translate(320 410)">
        <PendantShape shape={plate.id} color={gold.value} />
        {!thumbnail ? (
          <text
            className="necklace-name-text"
            x="0"
            y="7"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#20221f"
            fontFamily={font.family}
            fontSize={fontSize}
            fontWeight="500"
            letterSpacing="0"
            textLength={textLength}
            lengthAdjust="spacingAndGlyphs"
          >
            {displayName}
          </text>
        ) : null}
      </g>
    </g>
  );
}

export default function NameNecklacePreview({
  chain,
  plate,
  name,
  font,
  gold,
  idPrefix = "necklace",
}) {
  return (
    <svg
      viewBox="0 0 640 500"
      className="h-auto w-full"
      role="img"
      aria-label={`پیش‌نمایش تعاملی گردنبند اسمی${name.trim() ? ` برای ${name.trim()}` : ""}`}
    >
      <rect width="640" height="500" fill="#f1eadf" />
      <NameNecklaceArtwork
        chain={chain}
        plate={plate}
        name={name}
        font={font}
        gold={gold}
        idPrefix={idPrefix}
      />
      <text className="preview-caption preview-caption-chain" x="32" y="34" direction="rtl" textAnchor="end" fill="#62655e" fontFamily="Arial, sans-serif" fontSize="14" letterSpacing="0">
        پیش‌نمایش تعاملی دوبعدی
      </text>
      <text className="preview-caption preview-caption-chain" x="320" y="480" textAnchor="middle" fill="#62655e" fontFamily="Arial, sans-serif" fontSize="14">
        {plate.name} · {font.name} · {gold.name}
      </text>
    </svg>
  );
}

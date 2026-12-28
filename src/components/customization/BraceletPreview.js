import { formatNumber } from "@/lib/format";
import { getChainStyle } from "@/lib/customization";
import CharmShape from "./CharmShape";

const CHAIN_PATH = "M120 140C120 300 520 300 520 140C520 20 120 20 120 140";

function pointOnCharmArc(t) {
  const u = 1 - t;
  return {
    x: u ** 3 * 120 + 3 * u * u * t * 120 + 3 * u * t * t * 520 + t ** 3 * 520,
    y: u ** 3 * 140 + 3 * u * u * t * 300 + 3 * u * t * t * 300 + t ** 3 * 140,
  };
}

export function BraceletArtwork({ chain, charms, idPrefix = "bracelet" }) {
  const chainStyle = getChainStyle(chain);
  const gradientId = `${idPrefix}-chain-gold`;
  const charmScale =
    charms.length > 8 ? 0.55 : charms.length > 6 ? 0.72 : charms.length > 4 ? 0.85 : 1;

  return (
    <g>
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e2c98f" />
          <stop offset="50%" stopColor="#b28e52" />
          <stop offset="100%" stopColor="#d5b576" />
        </linearGradient>
      </defs>
      <path
        d={CHAIN_PATH}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth={chainStyle.strokeWidth}
        strokeDasharray={chainStyle.dashArray}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={CHAIN_PATH}
        fill="none"
        stroke="#fff7e6"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {charms.map((charm, index) => {
        const point = pointOnCharmArc((index + 1) / (charms.length + 1));
        return (
          <g key={charm.id} transform={`translate(${point.x} ${point.y})`}>
            <circle r="5" fill="#faf8f3" stroke="#b28e52" strokeWidth="2" />
            <line x1="0" y1="5" x2="0" y2="18" stroke="#b28e52" strokeWidth="2" />
            <g transform={`translate(0 38) scale(${charmScale})`}>
              <CharmShape shape={charm.shape} letter={charm.letter} color="#b28e52" />
            </g>
          </g>
        );
      })}
    </g>
  );
}

export default function BraceletPreview({ chain, charms, idPrefix = "bracelet" }) {
  return (
    <svg
      viewBox="0 0 640 360"
      className="h-auto w-full"
      role="img"
      aria-label={`پیش‌نمایش تعاملی دستبند با ${formatNumber(charms.length)} آویز`}
    >
      <rect width="640" height="360" fill="#f1eadf" />
      <BraceletArtwork chain={chain} charms={charms} idPrefix={idPrefix} />
      <text className="preview-caption preview-caption-chain" x="32" y="34" direction="rtl" textAnchor="end" fill="#62655e" fontFamily="Arial, sans-serif" fontSize="14" letterSpacing="0">
        پیش‌نمایش تعاملی دوبعدی
      </text>
      <text className="preview-caption preview-caption-chain" x="320" y="340" textAnchor="middle" fill="#62655e" fontFamily="Arial, sans-serif" fontSize="14">
        {charms.length === 0 ? "زنجیر شما، آماده آویز" : `${formatNumber(charms.length)} آویز · جابه‌جایی با فلش‌ها`}
      </text>
    </svg>
  );
}

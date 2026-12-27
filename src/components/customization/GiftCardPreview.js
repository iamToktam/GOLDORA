function wrapMessage(message, maxCharacters = 24, maxLines = 5) {
  const words = message.trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let currentLine = "";

  for (const word of words) {
    const candidate = currentLine ? `${currentLine} ${word}` : word;
    if (candidate.length <= maxCharacters) {
      currentLine = candidate;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  }
  if (currentLine) lines.push(currentLine);

  if (lines.length > maxLines) {
    const visibleLines = lines.slice(0, maxLines);
    visibleLines[maxLines - 1] = `${visibleLines[maxLines - 1]}…`;
    return visibleLines;
  }
  return lines;
}

export function GiftCardArtwork({ cardStyle, recipient, message }) {
  const hasRecipient = Boolean(recipient.trim());
  const hasMessage = Boolean(message.trim());
  const recipientText = hasRecipient ? recipient.trim() : "For you";
  const messageLines = wrapMessage(hasMessage ? message.trim() : "Your message");
  const recipientSize = recipientText.length > 18 ? 14 : 18;
  const smallTextColor = cardStyle.textValue;

  return (
    <g>
      <rect
        width="200"
        height="250"
        rx="3"
        fill={cardStyle.value}
        stroke={cardStyle.accentValue}
        strokeWidth="1.5"
      />
      <rect
        x="10"
        y="10"
        width="180"
        height="230"
        fill="none"
        stroke={cardStyle.accentValue}
        strokeOpacity="0.45"
      />
      <text
        x="100"
        y="35"
        textAnchor="middle"
        fill={smallTextColor}
        fontFamily="Arial, sans-serif"
        fontSize="9"
        letterSpacing="2"
      >
        GOLDORA
      </text>
      <line x1="55" y1="49" x2="145" y2="49" stroke={cardStyle.accentValue} strokeOpacity="0.6" />
      <text
        x="100"
        y="82"
        textAnchor="middle"
        fill={cardStyle.textValue}
        opacity={hasRecipient ? 1 : 0.75}
        fontFamily="Georgia, serif"
        fontSize={recipientSize}
        textLength={recipientText.length > 18 ? 160 : undefined}
        lengthAdjust="spacingAndGlyphs"
      >
        {recipientText}
      </text>
      <text
        x="100"
        y="105"
        textAnchor="middle"
        fill={smallTextColor}
        fontFamily="Arial, sans-serif"
        fontSize="8"
        letterSpacing="1.5"
      >
        A NOTE FOR YOU
      </text>
      <text
        x="24"
        y="140"
        fill={cardStyle.textValue}
        opacity={hasMessage ? 1 : 0.75}
        fontFamily="Georgia, serif"
        fontSize="11"
      >
        {messageLines.map((line, index) => (
          <tspan key={`${index}-${line}`} x="24" dy={index === 0 ? 0 : 17}>
            {line}
          </tspan>
        ))}
      </text>
      <text
        x="100"
        y="225"
        textAnchor="middle"
        fill={smallTextColor}
        fontFamily="Arial, sans-serif"
        fontSize="8"
        letterSpacing="1.5"
      >
        WITH LOVE
      </text>
    </g>
  );
}

export default function GiftCardPreview({ cardStyle, recipient, message }) {
  return (
    <svg
      viewBox="0 0 240 300"
      className="h-auto w-full"
      role="img"
      aria-label={`Live gift card preview${recipient.trim() ? ` for ${recipient.trim()}` : ""}`}
    >
      <rect width="240" height="300" fill="#f1eadf" />
      <text x="20" y="20" fill="#62655e" fontFamily="Arial, sans-serif" fontSize="9" letterSpacing="2">
        LIVE GIFT CARD
      </text>
      <g transform="translate(20 35)">
        <GiftCardArtwork cardStyle={cardStyle} recipient={recipient} message={message} />
      </g>
    </svg>
  );
}

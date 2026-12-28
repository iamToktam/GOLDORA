function wrapMessage(message, maxCharacters = 18, maxLines = 4) {
  const words = message.trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let currentLine = "";

  function pushCurrentLine() {
    if (currentLine) {
      lines.push(currentLine);
      currentLine = "";
    }
  }

  for (const word of words) {
    if (word.length > maxCharacters) {
      pushCurrentLine();
      for (let start = 0; start < word.length; start += maxCharacters) {
        const chunk = word.slice(start, start + maxCharacters);
        if (chunk.length === maxCharacters) lines.push(chunk);
        else currentLine = chunk;
      }
      continue;
    }

    const candidate = currentLine ? `${currentLine} ${word}` : word;
    if (candidate.length <= maxCharacters) {
      currentLine = candidate;
    } else {
      pushCurrentLine();
      currentLine = word;
    }
  }
  pushCurrentLine();

  if (lines.length > maxLines) {
    const visibleLines = lines.slice(0, maxLines);
    const lastLine = visibleLines[maxLines - 1];
    visibleLines[maxLines - 1] = `${lastLine.slice(0, maxCharacters - 1)}…`;
    return visibleLines;
  }
  return lines;
}

function GiftCardThumbnailArtwork({ cardStyle, recipientText, messageLines }) {
  return (
    <g className="gift-card-thumbnail">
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
        className="gift-card-thumbnail-text"
        x="100"
        y="45"
        textAnchor="middle"
        fill={cardStyle.textValue}
        fontFamily="Arial, sans-serif"
        fontSize="20"
        letterSpacing="0"
      >
        <tspan direction="ltr">GOLDORA</tspan>
      </text>
      <line x1="55" y1="65" x2="145" y2="65" stroke={cardStyle.accentValue} strokeOpacity="0.6" />
      <text
        className="gift-card-thumbnail-text"
        x="100"
        y="110"
        textAnchor="middle"
        fill={cardStyle.textValue}
        fontFamily="Vazirmatn, Georgia, serif"
        fontSize="20"
        textLength={recipientText.length > 10 ? 160 : undefined}
        lengthAdjust="spacingAndGlyphs"
      >
        {recipientText}
      </text>
      <text
        className="gift-card-thumbnail-text"
        x="100"
        y="155"
        textAnchor="middle"
        fill={cardStyle.textValue}
        fontFamily="Vazirmatn, Arial, sans-serif"
        fontSize="20"
        textLength="150"
        lengthAdjust="spacingAndGlyphs"
      >
        کارت هدیه
      </text>
      <text
        className="gift-card-thumbnail-text"
        x="24"
        y="200"
        direction="rtl"
        textAnchor="end"
        fill={cardStyle.textValue}
        fontFamily="Vazirmatn, Georgia, serif"
        fontSize="20"
        textLength="152"
        lengthAdjust="spacingAndGlyphs"
      >
        {messageLines[0] || "پیام شما"}
      </text>
    </g>
  );
}

export function GiftCardArtwork({ cardStyle, recipient, message, thumbnail = false }) {
  const hasRecipient = Boolean(recipient.trim());
  const hasMessage = Boolean(message.trim());
  const recipientText = hasRecipient ? recipient.trim() : "برای شما";
  const messageLines = wrapMessage(hasMessage ? message.trim() : "پیام شما");
  const recipientSize = recipientText.length > 18 ? 14 : 18;
  const smallTextColor = cardStyle.textValue;

  if (thumbnail) {
    return <GiftCardThumbnailArtwork cardStyle={cardStyle} recipientText={recipientText} messageLines={messageLines} />;
  }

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
        fontSize="14"
        letterSpacing="0"
      >
        <tspan direction="ltr">GOLDORA</tspan>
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
        fontSize="14"
        letterSpacing="0"
      >
        یادداشتی برای شما
      </text>
      <text
        x="24"
        y="140"
        direction="rtl"
        textAnchor="end"
        fill={cardStyle.textValue}
        opacity={hasMessage ? 1 : 0.75}
        fontFamily="Georgia, serif"
        fontSize="14"
      >
        {messageLines.map((line, index) => (
          <tspan
            key={`${index}-${line}`}
            x="24"
            dy={index === 0 ? 0 : 20}
            textLength={line.length > 12 ? 152 : undefined}
            lengthAdjust="spacingAndGlyphs"
          >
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
        fontSize="14"
        letterSpacing="0"
      >
        با عشق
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
      aria-label={`پیش‌نمایش تعاملی کارت هدیه${recipient.trim() ? ` برای ${recipient.trim()}` : ""}`}
    >
      <rect width="240" height="300" fill="#f1eadf" />
      <text x="20" y="20" direction="rtl" textAnchor="end" fill="#62655e" fontFamily="Arial, sans-serif" fontSize="14" letterSpacing="0">
        کارت هدیه تعاملی
      </text>
      <g transform="translate(20 35)">
        <GiftCardArtwork cardStyle={cardStyle} recipient={recipient} message={message} />
      </g>
    </svg>
  );
}

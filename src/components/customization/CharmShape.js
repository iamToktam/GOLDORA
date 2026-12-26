export default function CharmShape({ shape, letter = "A", color = "#b28e52" }) {
  const lineProps = {
    fill: "none",
    stroke: color,
    strokeWidth: 2.2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (shape) {
    case "heart":
      return (
        <path
          d="M0 21C-6 14-24 3-24-10C-24-24-8-28 0-16C8-28 24-24 24-10C24 3 6 14 0 21Z"
          fill={color}
          fillOpacity="0.9"
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      );
    case "star":
      return (
        <polygon
          points="0,-25 7,-8 25,-8 11,3 16,22 0,12 -16,22 -11,3 -25,-8 -7,-8"
          {...lineProps}
        />
      );
    case "butterfly":
      return (
        <g {...lineProps}>
          <path d="M0 0C-8-20-28-24-27-7C-26 7-10 10 0 0Z" />
          <path d="M0 0C8-20 28-24 27-7C26 7 10 10 0 0Z" />
          <path d="M0 2C-12 4-22 14-15 22C-7 28-2 14 0 2Z" />
          <path d="M0 2C12 4 22 14 15 22C7 28 2 14 0 2Z" />
          <path d="M0-14V20M0-14L-7-23M0-14L7-23" />
        </g>
      );
    case "moon":
      return (
        <path
          d="M10-24C-12-20-22-4-16 12C-10 26 8 28 20 16C4 20-8 10-8-4C-8-14-2-21 10-24Z"
          fill={color}
          fillOpacity="0.85"
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      );
    case "flower":
      return (
        <g {...lineProps}>
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse
              key={angle}
              cx="0"
              cy="-13"
              rx="7"
              ry="13"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle cx="0" cy="0" r="5" fill={color} stroke="none" />
        </g>
      );
    case "letter":
      return (
        <g>
          <circle r="23" {...lineProps} />
          <text
            x="0"
            y="8"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="26"
            fill={color}
          >
            {letter}
          </text>
        </g>
      );
    default:
      return null;
  }
}

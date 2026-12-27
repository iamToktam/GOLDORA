const outlineProps = {
  stroke: "#20221f",
  strokeOpacity: 0.22,
  strokeWidth: 2,
};

export default function PendantShape({ shape, color = "#c5a46a" }) {
  switch (shape) {
    case "circle":
      return <circle r="58" fill={color} {...outlineProps} />;
    case "oval":
      return <ellipse rx="78" ry="48" fill={color} {...outlineProps} />;
    case "heart":
      return (
        <path
          d="M0 52C-10 42-60 12-60-20C-60-45-35-58-15-45L0-32L15-45C35-58 60-45 60-20C60 12 10 42 0 52Z"
          fill={color}
          {...outlineProps}
          strokeLinejoin="round"
        />
      );
    case "rectangle":
    default:
      return <rect x="-92" y="-42" width="184" height="84" rx="5" fill={color} {...outlineProps} />;
  }
}

export default function SantaSleighDivider() {
  return (
    <div
      className="santa-sleigh-divider relative w-full h-16 md:h-20 overflow-hidden pointer-events-none select-none col-span-full border-b border-line"
      aria-hidden="true"
    >
      <div className="santa-track absolute bottom-0 left-0 flex items-end pointer-events-none">
        <svg
          viewBox="0 0 132 52"
          className="w-36 h-14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Sleigh runners and ornate body */}
          <path
            d="M6 46H74C81 46 86 42 87 36"
            stroke="#886B41"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M22 46V40M60 46V40"
            stroke="#886B41"
            strokeWidth="1.8"
          />
          <path
            d="M12 40H72L78 27H62L57 32H18L12 40Z"
            fill="#261E18"
            stroke="#886B41"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <path
            d="M16 36H68"
            stroke="#D4AF37"
            strokeWidth="0.9"
            strokeDasharray="3 2"
            opacity="0.85"
          />

          {/* Gleaming 18k gold gift boxes */}
          <g className="gold-glint">
            <rect
              x="16"
              y="24"
              width="11"
              height="8"
              rx="0.8"
              fill="#D4AF37"
              stroke="#886B41"
              strokeWidth="0.7"
            />
            <rect
              x="15.4"
              y="22.6"
              width="12.2"
              height="2.2"
              rx="0.5"
              fill="#E6C25A"
              stroke="#886B41"
              strokeWidth="0.6"
            />
            <rect x="20.6" y="22.6" width="1.8" height="9.4" fill="#B3261E" />

            <rect
              x="28.5"
              y="24"
              width="11"
              height="8"
              rx="0.8"
              fill="#C59B38"
              stroke="#886B41"
              strokeWidth="0.7"
            />
            <rect
              x="27.9"
              y="22.6"
              width="12.2"
              height="2.2"
              rx="0.5"
              fill="#D4AF37"
              stroke="#886B41"
              strokeWidth="0.6"
            />
            <rect x="33.1" y="22.6" width="1.8" height="9.4" fill="#B3261E" />

            <rect
              x="22"
              y="14.5"
              width="11.5"
              height="8"
              rx="0.8"
              fill="#E6C25A"
              stroke="#886B41"
              strokeWidth="0.7"
            />
            <rect
              x="21.3"
              y="13"
              width="12.9"
              height="2.3"
              rx="0.5"
              fill="#F3D98B"
              stroke="#886B41"
              strokeWidth="0.6"
            />
            <rect x="26.8" y="13" width="1.9" height="9.5" fill="#B3261E" />
            <rect
              x="22"
              y="17.8"
              width="11.5"
              height="1.5"
              fill="#B3261E"
              opacity="0.9"
            />
            <path
              d="M27.7 13C25.7 10.4 23 11 24.2 13M27.7 13C29.7 10.4 32.4 11 31.2 13"
              stroke="#B3261E"
              strokeWidth="1.1"
              strokeLinecap="round"
            />

            {/* Gold sparkles */}
            <path
              d="M18 11L19 13.2L21.2 14.2L19 15.2L18 17.4L17 15.2L14.8 14.2L17 13.2L18 11Z"
              fill="#E6C25A"
            />
            <path
              d="M37 8L37.8 10L39.8 10.8L37.8 11.6L37 13.6L36.2 11.6L34.2 10.8L36.2 10L37 8Z"
              fill="#D4AF37"
            />
          </g>

          {/* Santa Claus */}
          <path
            d="M43 32C43 25 46 22 52 22C58 22 61 25 61 32H43Z"
            fill="#B3261E"
          />
          <rect x="43" y="28" width="18" height="2.4" fill="#261E18" />
          <rect
            x="50.5"
            y="27.5"
            width="3.5"
            height="3.4"
            rx="0.5"
            fill="#D4AF37"
          />
          <path
            d="M58 25L65 26"
            stroke="#B3261E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle
            cx="65.5"
            cy="26"
            r="1.6"
            fill="#FCF9F5"
            stroke="#D8CFC2"
            strokeWidth="0.6"
          />

          <circle cx="52" cy="17" r="4.8" fill="#F5C9A6" />
          <circle cx="54" cy="16.2" r="0.7" fill="#261E18" />
          <circle cx="54.2" cy="18" r="1" fill="#E07A6B" opacity="0.65" />

          <path
            d="M47 18C47 22.5 50 25 53 25C56 25 58 22 57.5 18.5C56 19.5 54 20 52 20C50 20 48.2 19.2 47 18Z"
            fill="#FCF9F5"
            stroke="#D8CFC2"
            strokeWidth="0.7"
          />
          <path
            d="M50 18.2C51.5 17.5 53.5 17.5 55.2 18.4"
            stroke="#FCF9F5"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          <path
            d="M47 13.5C47.5 8 52 5.5 56.5 7.5C58 8.2 58.5 10.5 56.5 12.5L56 13.5H47Z"
            fill="#B3261E"
          />
          <rect
            x="46.2"
            y="12.5"
            width="11"
            height="2.6"
            rx="1.3"
            fill="#FCF9F5"
            stroke="#D8CFC2"
            strokeWidth="0.6"
          />
          <circle
            cx="46"
            cy="9.5"
            r="1.9"
            fill="#FCF9F5"
            stroke="#D8CFC2"
            strokeWidth="0.6"
          />

          <path
            d="M66 26C76 26 84 24 93 21.5"
            stroke="#886B41"
            strokeWidth="1"
          />

          {/* Rudolph */}
          <path
            d="M95 31L90 38L86 39"
            stroke="#6E5D46"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M98 31L96 39L92 41"
            stroke="#886B46"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M108 30L113 36L116 39"
            stroke="#6E5D46"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M110 29L117 33L121 35"
            stroke="#886B46"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M93 25.5C91 24 89.5 24.5 90.5 26.5"
            fill="#FCF9F5"
            stroke="#886B41"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <path
            d="M93 26.5C93 23.5 98 22.5 104 23.5C108 24 110 21 112.5 17C113.5 15.5 115.5 15 117.5 15.5L123 17.5C124.2 18 124.5 19.5 123.5 20.5C122.2 21.5 119 21.5 116.8 21C115.5 24 113.5 29.5 109.5 31C104 32 95 31 93 26.5Z"
            fill="#886B41"
          />
          <path
            d="M109.5 24C111.5 23 113 21 113.8 19.5C114.5 21.5 113.5 24.5 111 26.5Z"
            fill="#EFE7DC"
            opacity="0.85"
          />
          <path
            d="M109.5 22.2L114.2 23.6"
            stroke="#B3261E"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle
            cx="114"
            cy="24.5"
            r="1.4"
            fill="#E6C25A"
            stroke="#886B41"
            strokeWidth="0.5"
          />
          <path d="M114 15.8L111.5 13.8L113.5 16.8Z" fill="#6E5D46" />
          <circle cx="118.2" cy="17.6" r="0.7" fill="#261E18" />
          <path
            d="M115.5 15.2C115 12.5 113.5 10.5 112 9M114.2 12.5L111.5 12M116.8 15.2C117.5 12.5 119 10.5 120.5 9.2M118 12.5L120.5 12"
            stroke="#6E5D46"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <circle cx="123.8" cy="18.6" r="1.6" fill="#B3261E" />
          <circle
            cx="123.4"
            cy="18.2"
            r="0.5"
            fill="#FCF9F5"
            opacity="0.8"
          />
        </svg>
      </div>
    </div>
  );
}

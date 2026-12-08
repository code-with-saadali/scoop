export type Kind =
  | "jacket"
  | "shirt"
  | "blouse"
  | "knit"
  | "trousers"
  | "skirt"
  | "loafer";

const shade = "rgba(0,0,0,0.18)";
const light = "rgba(255,255,255,0.16)";

const BODY =
  "M62 22 L84 8 Q100 24 116 8 L138 22 L180 62 L170 160 L150 160 L146 208 L54 208 L50 160 L30 160 L20 62 Z";

function Shoe({ color }: { color: string }) {
  return (
    <>
      <path
        d="M6 60 Q6 34 40 32 L84 34 Q112 32 130 22 Q160 24 164 56 Q164 70 148 70 L18 70 Q6 70 6 60Z"
        fill={color}
      />
      <path d="M6 66 H164 V72 Q164 76 150 76 H20 Q6 76 6 70Z" fill={shade} />
      <path d="M86 36 Q112 34 132 26" stroke={light} strokeWidth="3" fill="none" />
    </>
  );
}

export default function Garment({
  kind,
  color,
  className = "",
}: {
  kind: Kind;
  color: string;
  className?: string;
}) {
  const common = { className, "aria-hidden": true } as const;

  switch (kind) {
    case "jacket":
      return (
        <svg viewBox="0 0 200 220" {...common}>
          <path d={BODY} fill={color} />
          <path d="M62 22 L50 160 M138 22 L150 160" stroke={shade} strokeWidth="2" fill="none" />
          <path d="M84 8 Q100 24 116 8 L128 24 L100 64 L72 24 Z" fill={shade} />
          <path d="M100 64 V208" stroke={shade} strokeWidth="2" />
          <rect x="62" y="130" width="26" height="22" rx="3" fill="none" stroke={shade} strokeWidth="2" />
          <rect x="112" y="130" width="26" height="22" rx="3" fill="none" stroke={shade} strokeWidth="2" />
          {[88, 110, 132].map((y) => (
            <circle key={y} cx="106" cy={y} r="3" fill={shade} />
          ))}
          <path d="M30 60 L40 150" stroke={light} strokeWidth="3" />
        </svg>
      );

    case "shirt":
      return (
        <svg viewBox="0 0 200 220" {...common}>
          <path d={BODY} fill={color} />
          <path d="M84 8 L100 40 L72 30 Z M116 8 L100 40 L128 30 Z" fill={shade} />
          <path d="M100 40 V208" stroke={shade} strokeWidth="2" />
          {[62, 90, 118, 146, 174].map((y) => (
            <circle key={y} cx="106" cy={y} r="2.5" fill={shade} />
          ))}
          <path d="M30 150 H50 M150 150 H170" stroke={shade} strokeWidth="3" />
        </svg>
      );

    case "blouse":
      return (
        <svg viewBox="0 0 200 220" {...common}>
          <path d={BODY} fill={color} />
          <path d="M84 8 Q100 32 116 8 Q100 22 84 8Z" fill={shade} />
          <path d="M100 30 L74 16 L76 46 Z M100 30 L126 16 L124 46 Z" fill={shade} />
          <circle cx="100" cy="30" r="6" fill={shade} />
          <path d="M100 46 V208" stroke={light} strokeWidth="2" />
          <path d="M30 150 H50 M150 150 H170" stroke={shade} strokeWidth="3" />
          <path d="M34 62 L44 150" stroke={light} strokeWidth="4" />
        </svg>
      );

    case "knit":
      return (
        <svg viewBox="0 0 200 220" {...common}>
          <path d={BODY} fill={color} />
          <path d="M82 8 Q100 30 118 8 L130 16 Q100 46 70 16 Z" fill={shade} />
          <rect x="54" y="196" width="92" height="12" fill={shade} />
          <path d="M30 150 H50 M150 150 H170" stroke={shade} strokeWidth="6" />
          <path d="M70 60 V190 M100 60 V190 M130 60 V190" stroke={light} strokeWidth="2" />
        </svg>
      );

    case "trousers":
      return (
        <svg viewBox="0 0 120 270" {...common}>
          <path d="M18 0 H102 L112 262 H68 L60 80 L52 262 H8 Z" fill={color} />
          <rect x="18" y="0" width="84" height="10" fill={shade} />
          <path d="M60 10 V80" stroke={shade} strokeWidth="2" />
          <path d="M32 12 L30 262 M88 12 L90 262" stroke={light} strokeWidth="2" />
        </svg>
      );

    case "skirt":
      return (
        <svg viewBox="0 0 140 270" {...common}>
          <path d="M32 0 H108 L136 258 Q70 276 4 258 Z" fill={color} />
          <rect x="32" y="0" width="76" height="10" fill={shade} />
          <path d="M70 10 V264 M50 10 L36 262 M90 10 L104 262" stroke={light} strokeWidth="2" />
        </svg>
      );

    case "loafer":
      return (
        <svg viewBox="0 0 270 90" {...common}>
          <g transform="translate(0 6)">
            <Shoe color={color} />
          </g>
          <g transform="translate(100 0)">
            <Shoe color={color} />
          </g>
        </svg>
      );
  }
}
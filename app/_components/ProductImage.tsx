/**
 * Renders one garment from the /images/fashion-catalog.png sprite (6 cols x 3 rows).
 * The sprite has a white background, so it must sit on a coloured surface with
 * `mix-blend-multiply` (applied here) to drop the white out.
 */

export type Slot = "top" | "bottom" | "shoe";

export const RATIO: Record<Slot, number> = {
  top: 256 / 355,
  bottom: 256 / 475,
  shoe: 256 / 194,
};

const ROW: Record<Slot, { height: number; offset: number }> = {
  top: { height: 355, offset: 0 },
  bottom: { height: 475, offset: 355 },
  shoe: { height: 194, offset: 830 },
};

export default function ProductImage({
  slot,
  col,
  className = "",
  style,
}: {
  slot: Slot;
  col: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { height, offset } = ROW[slot];
  return (
    <div
      aria-hidden
      className={`mix-blend-multiply ${className}`}
      style={{
        aspectRatio: RATIO[slot],
        backgroundImage: "url('/images/fashion-catalog.png')",
        backgroundRepeat: "no-repeat",
        backgroundSize: `600% ${(1024 / height) * 100}%`,
        backgroundPosition: `${col * 20}% ${(offset / (1024 - height)) * 100}%`,
        ...style,
      }}
    />
  );
}

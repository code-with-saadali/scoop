/**
 * Renders one garment from its own transparent image in
 * /images/catalog/{slot}-{col}.webp. The white background has been cut out, so
 * no blend mode is needed — the garment sits cleanly on any surface.
 */

export type Slot = "top" | "bottom" | "shoe";

export const RATIO: Record<Slot, number> = {
  top: 256 / 355,
  bottom: 256 / 475,
  shoe: 256 / 194,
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
  return (
    <div
      aria-hidden
      className={className}
      style={{
        aspectRatio: RATIO[slot],
        backgroundImage: `url('/images/catalog/${slot}-${col}.webp')`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "contain",
        backgroundPosition: "center",
        ...style,
      }}
    />
  );
}

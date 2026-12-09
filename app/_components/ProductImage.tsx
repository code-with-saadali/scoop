/**
 * Renders one garment from its own transparent image in
 * /imges/{Tops|Pants|Shoes}/*.webp (resolved via catalog's imageSrc). The white
 * background has been cut out, so no blend mode is needed — the garment sits
 * cleanly on any surface.
 */

import { imageSrc } from "./catalog";

export type Slot = "top" | "bottom" | "shoe";

export const RATIO: Record<Slot, number> = {
  top: 418 / 627,
  bottom: 341 / 768,
  shoe: 1,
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
        backgroundImage: `url('${imageSrc(slot, col)}')`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "contain",
        backgroundPosition: "center",
        ...style,
      }}
    />
  );
}

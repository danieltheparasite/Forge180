import { PixelIcon } from "@/components/pixel";
import { cn } from "@/lib/utils";

/** A saved operator portrait (pixel PNG), or a blank silhouette until one is forged. */
export function Portrait({ thumb, size = 40, className, ring }: { thumb?: string | null; size?: number; className?: string; ring?: boolean }) {
  return (
    <span className={cn("slot relative inline-grid shrink-0 place-items-center overflow-hidden", ring && "on", className)} style={{ width: size, height: size }}>
      {thumb
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={thumb} alt="" width={size} height={size} style={{ imageRendering: "pixelated", width: "100%", height: "100%", objectFit: "cover" }} />
        : <PixelIcon name="face" size={Math.round(size * 0.7)} play="off" pal={{ K: "#3a4640", H: "#1a2420", R: "#3a4640", w: "#3a4640", k: "#0d1210" }} />}
    </span>
  );
}

import { PixelIcon } from "@/components/pixel";

/** The streak flame: animated when lit, a grey ember when not. */
export function Flame({ size = 32, lit = true, className }: { size?: number; lit?: boolean; className?: string }) {
  return <PixelIcon name="flame" size={size} play={lit ? "always" : "off"} fps={6} className={className} pal={lit ? undefined : { o: "#4a5a52", y: "#5f7268", w: "#8fa399" }} />;
}

import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
  separator?: string;
}

export function Marquee({ items, className, separator = "✦" }: MarqueeProps) {
  const track = [...items, ...items];
  return (
    <div
      className={cn(
        "relative flex overflow-hidden border-y border-navy/5 bg-white/60 py-5 backdrop-blur-sm",
        className,
      )}
    >
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />

      <div className="marquee-track flex w-max shrink-0 items-center gap-8 whitespace-nowrap">
        {track.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-8">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-charcoal/70">
              {item}
            </span>
            <span className="text-accent/50 text-xs">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

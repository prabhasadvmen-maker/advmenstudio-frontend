import { cn } from "@/lib/utils";

type Props = {
  items: string[];
  className?: string;
  speed?: "normal" | "slow";
  tone?: "dark" | "light" | "orange";
  separator?: string;
};

/** CSS-only infinite marquee — no JS, no layout thrash. */
export function Marquee({
  items,
  className,
  speed = "normal",
  tone = "dark",
  separator = "✳",
}: Props) {
  const row = [...items, ...items];
  const toneClass =
    tone === "light"
      ? "text-white"
      : tone === "orange"
        ? "text-orange"
        : "text-ink";

  return (
    <div className={cn("relative flex w-full overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max shrink-0 items-center gap-10 whitespace-nowrap pr-10",
          speed === "slow" ? "animate-marquee-slow" : "animate-marquee",
          toneClass,
        )}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="display-sm uppercase">{item}</span>
            <span className="text-orange text-xl" aria-hidden>
              {separator}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

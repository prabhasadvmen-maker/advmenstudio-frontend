import { cn } from "@/lib/utils";

export function Tag({
  children,
  className,
  tone = "neutral",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "neutral" | "orange" | "light";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.18em]",
        tone === "neutral" && "border-line bg-white/70 text-ink-60",
        tone === "orange" && "border-orange/30 bg-orange/10 text-orange",
        tone === "light" && "border-white/25 bg-white/10 text-white/80",
        className,
      )}
    >
      {children}
    </span>
  );
}

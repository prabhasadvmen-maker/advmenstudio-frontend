import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  kicker?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  size?: "lg" | "md";
  className?: string;
  action?: ReactNode;
  tone?: "dark" | "light";
};

export function SectionHeading({
  kicker,
  title,
  intro,
  align = "left",
  size = "lg",
  className,
  action,
  tone = "dark",
}: Props) {
  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6",
        align === "center" && "items-center text-center",
        action && "lg:flex-row lg:items-end lg:justify-between lg:gap-16",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-5",
          align === "center" ? "items-center" : "items-start",
          action && "lg:max-w-3xl",
        )}
      >
        {kicker ? (
          <span
            className="rv kicker inline-flex items-center gap-2.5 text-orange"
            data-rv
          >
            <span className="inline-block h-px w-8 bg-orange" aria-hidden />
            {kicker}
          </span>
        ) : null}

        <h2
          className={cn(
            "rv text-balance-tight",
            size === "lg" ? "display-lg" : "display-md",
            tone === "light" ? "text-white" : "text-ink",
          )}
          data-rv
          data-rv-delay="60"
        >
          {title}
        </h2>

        {intro ? (
          <p
            className={cn(
              "rv lede max-w-2xl",
              tone === "light" && "text-white/65",
            )}
            data-rv
            data-rv-delay="120"
          >
            {intro}
          </p>
        ) : null}
      </div>

      {action ? (
        <div className="rv shrink-0" data-rv data-rv-delay="180">
          {action}
        </div>
      ) : null}
    </div>
  );
}

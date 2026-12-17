import Image from "next/image";
import { LOGO_ASPECT, LOGO_SRC, LOGO_SRC_LIGHT } from "@/lib/brand";
import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
  /** Rendered height of the logo in px. */
  height?: number;
  priority?: boolean;
};

/**
 * Renders the supplied ADVMEN STUDIO logo when one is installed
 * (see lib/brand.ts), otherwise a neutral typographic placeholder.
 */
export function Logo({
  variant = "dark",
  className,
  height = 30,
  priority = false,
}: LogoProps) {
  const src = variant === "light" ? (LOGO_SRC_LIGHT ?? LOGO_SRC) : LOGO_SRC;

  if (src) {
    return (
      <Image
        src={src}
        alt="ADVMEN STUDIO"
        width={Math.round(height * LOGO_ASPECT)}
        height={height}
        priority={priority}
        quality={92}
        className={cn("w-auto", className)}
        style={{ height }}
      />
    );
  }

  const ink = variant === "light" ? "text-white" : "text-ink";

  return (
    <span
      className={cn("inline-flex items-center gap-2.5 select-none", className)}
      aria-label="ADVMEN STUDIO"
      style={{ height }}
    >
      <ApertureMark className="shrink-0" size={height} variant={variant} />
      <span className="flex flex-col justify-center leading-none">
        <span
          className={cn(
            "font-display font-extrabold uppercase leading-[0.85] tracking-[-0.035em]",
            ink,
          )}
          style={{ fontSize: height * 0.72 }}
        >
          Advmen
        </span>
        <span
          className="font-mono uppercase text-orange leading-none"
          style={{ fontSize: height * 0.26, letterSpacing: "0.34em" }}
        >
          Studio
        </span>
      </span>
    </span>
  );
}

export function ApertureMark({
  size = 28,
  className,
  variant = "dark",
}: {
  size?: number;
  className?: string;
  variant?: "dark" | "light";
}) {
  const stroke = variant === "light" ? "#FFFFFF" : "#111111";
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="32" cy="32" r="29" fill="#FF6500" />
      <g
        fill="none"
        stroke={stroke}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="32" cy="32" r="15.5" />
        <path d="M32 16.5 L40.4 31" />
        <path d="M45.4 40.7 L28.6 40.7" />
        <path d="M18.6 40.7 L27 26.2" />
      </g>
      <circle cx="32" cy="32" r="3.1" fill={stroke} />
    </svg>
  );
}

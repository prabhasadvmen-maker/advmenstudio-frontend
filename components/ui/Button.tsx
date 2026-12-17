"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-orange text-white hover:bg-[#e85b00] shadow-[0_10px_30px_-10px_rgba(255,101,0,0.65)]",
  outline:
    "border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-white",
  ghost: "text-ink hover:text-orange",
  light:
    "bg-white text-ink hover:bg-cream border border-white/0 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.3)]",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-[0.8125rem]",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-8 text-[0.9375rem]",
};

export type ButtonProps = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  withArrow = false,
  children,
  className,
  ...rest
}: ButtonProps & ComponentProps<"button">) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 26 }}
      className={cn(base, variants[variant], sizes[size], className)}
      {...(rest as ComponentProps<typeof motion.button>)}
    >
      <span className="relative z-10">{children}</span>
      {withArrow ? <Arrow /> : null}
    </motion.button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  withArrow = false,
  children,
  className,
  href,
  external,
  ...rest
}: ButtonProps & {
  href: string;
  external?: boolean;
} & Omit<ComponentProps<typeof Link>, "href" | "children" | "className">) {
  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {withArrow ? <Arrow /> : null}
    </>
  );

  const classes = cn(base, variants[variant], sizes[size], className);

  if (external) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 26 }}
        className={classes}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 26 }}
      className="inline-flex"
    >
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    </motion.div>
  );
}

function Arrow() {
  return (
    <span className="relative z-10 grid size-4 place-items-center overflow-hidden">
      <ArrowUpRight
        className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 group-hover:-translate-y-3"
        strokeWidth={2}
      />
      <ArrowUpRight
        className="absolute size-4 -translate-x-3 translate-y-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0"
        strokeWidth={2}
      />
    </span>
  );
}

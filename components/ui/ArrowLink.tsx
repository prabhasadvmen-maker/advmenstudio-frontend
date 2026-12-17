import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function ArrowLink({
  href,
  children,
  className,
  tone = "dark",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light" | "orange";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group/al inline-flex items-center gap-2 text-sm font-medium tracking-tight transition-colors",
        tone === "light"
          ? "text-white/80 hover:text-white"
          : tone === "orange"
            ? "text-orange hover:text-[#e85b00]"
            : "text-ink hover:text-orange",
        className,
      )}
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/al:origin-left group-hover/al:scale-x-100" />
      </span>
      <ArrowRight className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/al:translate-x-1.5" />
    </Link>
  );
}

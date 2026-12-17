import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { navItems } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-cream">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(to right, #111 1px, transparent 1px), linear-gradient(to bottom, #111 1px, transparent 1px)",
          backgroundSize: "88px 88px",
        }}
      />
      <div className="container-x relative py-24 text-center">
        <span className="kicker mb-6 inline-block text-orange">Error 404</span>
        <h1 className="display-lg mb-6 text-ink">
          This frame
          <br />
          <span className="text-orange">does not exist.</span>
        </h1>
        <p className="lede mx-auto mb-10 max-w-lg">
          The page you were looking for has moved, or never made the final cut.
        </p>
        <div className="mb-14 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/" size="lg" withArrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/portfolio" size="lg" variant="outline">
            View the portfolio
          </ButtonLink>
        </div>
        <nav aria-label="Site" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-grey transition-colors hover:text-orange"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

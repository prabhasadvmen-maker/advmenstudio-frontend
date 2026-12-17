import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { portfolio } from "@/data/portfolio";
import { USING_DEMO_PORTFOLIO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected photography and video work by ADVMEN STUDIO — events, product shoots, business promotions, reels, YouTube production and commercial brand films.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Portfolio | ADVMEN STUDIO",
    description:
      "Events, product, business, reels, YouTube and commercial film work from ADVMEN STUDIO.",
    url: "/portfolio",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        kicker="Selected work"
        title="The"
        accent="portfolio."
        intro="Filter by format, hover a project for motion, open any frame full screen, or step into the project for the full story."
        crumbs={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
      />

      <section className="bg-white py-16 md:py-24">
        <div className="container-x">
          {USING_DEMO_PORTFOLIO ? (
            <p className="mb-10 flex items-start gap-3 rounded-2xl border border-orange/20 bg-cream px-5 py-4 text-[0.8125rem] leading-relaxed text-ink-60 md:mb-14">
              <span className="mt-1 size-1.5 shrink-0 rotate-45 bg-orange" aria-hidden />
              <span>
                <strong className="font-medium text-ink">Demo content.</strong>{" "}
                Every project below is marked <em>Demo</em> and exists to show
                how real ADVMEN STUDIO work will be presented. Replace the
                entries in <code className="font-mono text-[0.75rem]">data/portfolio.ts</code>{" "}
                with real projects and set{" "}
                <code className="font-mono text-[0.75rem]">USING_DEMO_PORTFOLIO</code>{" "}
                to <code className="font-mono text-[0.75rem]">false</code> in{" "}
                <code className="font-mono text-[0.75rem]">lib/site.ts</code> to
                remove these markers.
              </span>
            </p>
          ) : null}

          <PortfolioGrid items={portfolio} />
        </div>
      </section>

      <CtaBand
        title="Want work like this for your brand?"
        intro="Tell us the format, the date and where it needs to run. We will scope it properly."
      />
    </>
  );
}

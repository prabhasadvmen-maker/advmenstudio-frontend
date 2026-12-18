import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { FilmWall } from "@/components/portfolio/FilmWall";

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
        intro="Every film we have delivered. Filter by client, hover a card to preview it, tap to watch full screen with sound."
        crumbs={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
      />

      <section className="bg-white py-16 md:py-24">
        <div className="container-x">
          <FilmWall />
        </div>
      </section>

      <CtaBand
        title="Want work like this for your brand?"
        intro="Tell us the format, the date and where it needs to run. We will scope it properly."
      />
    </>
  );
}

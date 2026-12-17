import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { StudioSetupSection } from "@/components/home/StudioSetupSection";
import { AboutIntro } from "@/components/home/AboutIntro";
import { PortfolioPreview } from "@/components/home/PortfolioPreview";
import { Process } from "@/components/home/Process";
import { WhyAdvmen } from "@/components/home/WhyAdvmen";
import { Testimonials } from "@/components/home/Testimonials";
import { FinalCta } from "@/components/home/FinalCta";
import { Marquee } from "@/components/ui/Marquee";

export const metadata: Metadata = {
  title: "ADVMEN STUDIO — Photography, Videography & Creative Production",
  description:
    "ADVMEN STUDIO is a full-service photography, videography and creative production house. Events, product shoots, business promotions, reels, YouTube and commercial films — produced end to end.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="border-y border-line bg-white py-5">
        <Marquee
          items={[
            "Events",
            "Product",
            "Business Promos",
            "Reels",
            "YouTube",
            "Brand Films",
            "Studio Setup",
          ]}
        />
      </div>

      <ServicesShowcase />
      <StudioSetupSection />
      <AboutIntro />
      <PortfolioPreview />
      <Process />
      <WhyAdvmen />
      <Testimonials />
      <FinalCta />
    </>
  );
}

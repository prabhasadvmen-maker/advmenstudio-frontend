import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/shared/CtaBand";
import { Marquee } from "@/components/ui/Marquee";
import { WhyAdvmen } from "@/components/home/WhyAdvmen";
import { Accordion } from "@/components/ui/Accordion";
import { services } from "@/data/services";
import { faqs } from "@/data/faqs";
import { studio } from "@/lib/site";
import { siteMedia } from "@/lib/frames";
import { LoopVideo } from "@/components/ui/LoopVideo";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    "ADVMEN STUDIO is a full-service creative production house — photography, videography, editing and delivery handled end to end by one team with its own camera setup and production space.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About ADVMEN STUDIO",
    description: studio.description,
    url: "/about",
  },
};

const principles = [
  {
    title: "Planned, not improvised",
    body: "Every shoot starts on paper. Concept, shot list, schedule — agreed before anyone picks up a camera.",
  },
  {
    title: "Lit, not just taken",
    body: "Light is the difference between a snapshot and a frame. We bring and shape our own.",
  },
  {
    title: "Finished in-house",
    body: "Editing, colour and sound happen with the same team that shot it, so intent survives post.",
  },
  {
    title: "Made for where it runs",
    body: "A feed, a listing, a screen, a print. Format drives the decisions, not the other way round.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About the studio"
        title="A creative production house for"
        accent="every format."
        intro="ADVMEN STUDIO plans, shoots, edits and delivers. One team, our own camera setup and production space, and a process built so you always know what is happening next."
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* Story */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-20">
          <div className="relative">
            <div className="clip-reveal media-zoom relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)]" data-rv>
              <LoopVideo
                src={siteMedia.aboutPrimary.video}
                poster={siteMedia.aboutPrimary.poster}
                label={siteMedia.aboutPrimary.alt}
                className="absolute inset-0"
              />
            </div>
            <div
              className="rv absolute -bottom-7 -right-3 hidden w-[42%] max-w-[220px] overflow-hidden rounded-[20px] border-[6px] border-white shadow-[var(--shadow-lift)] sm:block"
              data-rv
              data-rv-delay="200"
            >
              <div className="media-zoom relative aspect-[4/5]">
                <LoopVideo
                  src={siteMedia.aboutInset.video}
                  poster={siteMedia.aboutInset.poster}
                  label={siteMedia.aboutInset.alt}
                  className="absolute inset-0"
                />
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              kicker="Who we are"
              size="md"
              title={
                <>
                  We are a production team first,
                  <br className="hidden md:block" /> a{" "}
                  <span className="text-orange">camera crew second.</span>
                </>
              }
              className="mb-8"
            />

            <div className="flex flex-col gap-5 text-[0.9375rem] leading-relaxed text-ink-60">
              <p className="rv" data-rv>
                ADVMEN STUDIO is a full-service photography, videography and
                creative production house. We work across personal events,
                commercial shoots, product photography, business promotions,
                social media content, YouTube production and corporate films —
                the full range, handled by one team to one standard.
              </p>
              <p className="rv" data-rv data-rv-delay="60">
                Having our own camera setup and production facilities changes how
                a project runs. There is no waiting on rental availability, no
                last-minute substitution of equipment, and no gap between the
                people who planned the shoot and the people who execute it.
              </p>
              <p className="rv" data-rv data-rv-delay="120">
                The work is built backwards from where it will be seen. A product
                listing, an Instagram feed, a launch screening and a corporate
                deck all ask for different things, and we make those decisions
                before the shoot rather than after it.
              </p>
            </div>

            <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2">
              {principles.map((p, i) => (
                <div
                  key={p.title}
                  className="rv bg-white p-6 transition-colors duration-500 hover:bg-cream"
                  data-rv
                  data-rv-delay={i * 60}
                >
                  <h3 className="display-sm mb-2 text-[1.0625rem] text-ink">
                    {p.title}
                  </h3>
                  <p className="text-[0.8125rem] leading-relaxed text-ink-60">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="border-y border-line bg-cream py-5">
        <Marquee
          items={services.map((s) => s.shortTitle)}
          tone="dark"
          speed="slow"
        />
      </div>

      <WhyAdvmen />

      {/* FAQ */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading
            kicker="Questions"
            size="md"
            title={
              <>
                Things people ask
                <br className="hidden lg:block" /> before{" "}
                <span className="text-orange">booking.</span>
              </>
            }
            intro="If your question is not here, message us — we answer quickly."
          />
          <div className="rv" data-rv>
            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Let's talk about what you are planning."
        intro="Share the brief, the date and where the content needs to run. We will come back with a scope and a quote."
      />
    </>
  );
}

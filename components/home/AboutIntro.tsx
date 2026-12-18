import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { siteMedia } from "@/lib/frames";
import { LoopVideo } from "@/components/ui/LoopVideo";

const formats = [
  "Personal events",
  "Commercial shoots",
  "Product photography",
  "Business promotions",
  "Social media content",
  "YouTube production",
  "Corporate films",
];

export function AboutIntro() {
  return (
    <section className="relative bg-cream py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-20">
        {/* Image composition */}
        <div className="relative">
          <div
            className="clip-reveal media-zoom relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] sm:aspect-[4/4.2]"
            data-rv
          >
            <LoopVideo
              src={siteMedia.homeAbout.video}
              poster={siteMedia.homeAbout.poster}
              label={siteMedia.homeAbout.alt}
              className="absolute inset-0"
            />
          </div>

          <div
            className="rv absolute -bottom-8 -right-2 w-[46%] max-w-[230px] overflow-hidden rounded-[22px] border-[6px] border-cream shadow-[var(--shadow-lift)] sm:-right-6 lg:-right-10"
            data-rv
            data-rv-delay="220"
          >
            <div className="media-zoom relative aspect-square">
              <LoopVideo
                src={siteMedia.homeAboutInset.video}
                poster={siteMedia.homeAboutInset.poster}
                label={siteMedia.homeAboutInset.alt}
                className="absolute inset-0"
              />
            </div>
          </div>

          <div
            className="rv absolute -left-3 top-8 hidden rotate-[-6deg] rounded-full bg-orange px-5 py-3 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-white shadow-[var(--shadow-orange)] lg:block"
            data-rv
            data-rv-delay="320"
          >
            Multi-format
          </div>
        </div>

        {/* Copy */}
        <div>
          <SectionHeading
            kicker="About the studio"
            size="md"
            title={
              <>
                A production house built for{" "}
                <span className="text-orange">every format</span> your story needs.
              </>
            }
            intro="ADVMEN STUDIO is a full-service photography, videography and creative production house. We plan, shoot, edit and deliver — with our own camera setup, our own production space and a team that stays on the project from the first conversation to the final file."
            className="mb-9"
          />

          <ul className="mb-9 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {formats.map((f, i) => (
              <li
                key={f}
                className="rv flex items-center gap-3 border-b border-line/80 pb-3 text-[0.9375rem] text-ink-80"
                data-rv
                data-rv-delay={i * 50}
              >
                <span className="size-1.5 shrink-0 rotate-45 bg-orange" aria-hidden />
                {f}
              </li>
            ))}
          </ul>

          <div className="rv" data-rv>
            <ArrowLink href="/about">More about ADVMEN STUDIO</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}

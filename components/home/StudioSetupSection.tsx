import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { capabilities } from "@/data/studio";
import { LoopVideo } from "@/components/ui/LoopVideo";

export function StudioSetupSection() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "100px 100px",
          maskImage: "radial-gradient(80% 60% at 50% 40%, #000, transparent)",
        }}
      />
      <div className="pointer-events-none absolute -left-[10%] top-[18%] size-[36vw] max-w-[520px] rounded-full bg-orange/10 blur-[120px]" />

      <div className="container-x relative">
        <SectionHeading
          kicker="Studio setup"
          tone="light"
          title={
            <>
              We bring the studio
              <br className="hidden md:block" /> to your <span className="text-orange">story.</span>
            </>
          }
          intro="Owned equipment, a controlled production space and a crew that knows how to use both. Everything from the first light stand to the final export happens with our own setup."
          action={
            <ButtonLink href="/studio-setup" variant="light" size="md" withArrow>
              Inside the studio
            </ButtonLink>
          }
          className="mb-14 md:mb-20"
        />

        <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <article
              key={c.id}
              className="rv group relative flex min-h-[320px] flex-col justify-end overflow-hidden bg-ink p-7 md:min-h-[380px]"
              data-rv
              data-rv-delay={i * 60}
            >
              {/* Capability cards carry no photograph: the studio has no shot of
                  its own kit, and stock gear imagery would imply equipment it
                  has not confirmed owning. */}
              <LoopVideo
                src={c.media.video}
                poster={c.media.poster}
                label={c.media.alt}
                className="absolute inset-0 opacity-40 transition-opacity duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />

              <div className="relative">
                <span className="kicker mb-3 block text-orange">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display-sm mb-3 text-white">{c.title}</h3>
                <p className="max-w-sm text-sm leading-relaxed text-white/60">
                  {c.description}
                </p>
              </div>

              <span className="absolute right-0 top-0 h-px w-0 bg-orange transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
            </article>
          ))}
        </div>

        <p className="rv mt-8 max-w-3xl font-mono text-[0.6875rem] leading-relaxed tracking-[0.08em] text-white/35" data-rv>
          Capabilities are described by category. Exact equipment models and
          specifications are confirmed per project during planning.
        </p>
      </div>
    </section>
  );
}

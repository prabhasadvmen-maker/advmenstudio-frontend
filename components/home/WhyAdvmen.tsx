import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyAdvmen } from "@/data/studio";

export function WhyAdvmen() {
  return (
    <section className="relative bg-white py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          kicker="Why ADVMEN"
          title={
            <>
              Why studios, brands and
              <br className="hidden md:block" /> businesses{" "}
              <span className="text-orange">work with us.</span>
            </>
          }
          intro="No inflated numbers, no borrowed credentials — just how we are set up and how we work."
          className="mb-14 md:mb-20"
        />

        <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {whyAdvmen.map((item, i) => (
            <div
              key={item.index}
              className="rv group relative flex flex-col gap-4 bg-white p-8 transition-colors duration-500 hover:bg-cream md:p-10"
              data-rv
              data-rv-delay={i * 50}
            >
              <span className="font-mono text-[0.6875rem] tracking-[0.22em] text-orange">
                {item.index}
              </span>
              <h3 className="display-sm text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-ink-60">{item.body}</p>
              <span className="mt-2 h-px w-10 bg-orange transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

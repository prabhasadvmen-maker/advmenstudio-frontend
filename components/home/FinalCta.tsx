import { MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { contact } from "@/lib/site";
import { quickWhatsAppUrl } from "@/lib/whatsapp";
import { siteMedia } from "@/lib/frames";
import { LoopVideo } from "@/components/ui/LoopVideo";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white md:py-36">
      <LoopVideo
        src={siteMedia.cta.video}
        poster={siteMedia.cta.poster}
        label={siteMedia.cta.alt}
        className="absolute inset-0 opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/85 to-ink" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-[70vw] max-w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange/15 blur-[140px]" />

      <div className="container-x relative flex flex-col items-center text-center">
        <span className="rv kicker mb-7 inline-flex items-center gap-2.5 text-orange" data-rv>
          <span className="inline-block h-px w-8 bg-orange" aria-hidden />
          Let&rsquo;s build it
        </span>

        <h2 className="rv display-lg text-balance-tight text-white" data-rv data-rv-delay="60">
          Your idea deserves
          <br />a <span className="text-orange">great production.</span>
        </h2>

        <p className="rv lede mt-7 max-w-xl text-white/60" data-rv data-rv-delay="120">
          Let&rsquo;s create something extraordinary together.
        </p>

        <div
          className="rv mt-10 flex flex-wrap items-center justify-center gap-3"
          data-rv
          data-rv-delay="180"
        >
          <ButtonLink href="/contact" size="lg" withArrow>
            Start Your Project
          </ButtonLink>
          <ButtonLink
            href={quickWhatsAppUrl()}
            external
            size="lg"
            variant="light"
          >
            <span className="inline-flex items-center gap-2">
              <MessageCircle className="size-4" />
              WhatsApp us
            </span>
          </ButtonLink>
        </div>

        <div
          className="rv mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
          data-rv
          data-rv-delay="240"
        >
          {contact.phones.map((p) => (
            <a
              key={p.href}
              href={p.href}
              className="inline-flex items-center gap-2 font-mono text-sm text-white/70 transition-colors hover:text-orange"
            >
              <Phone className="size-4 text-orange" strokeWidth={1.8} />
              {p.label}
            </a>
          ))}
          <a
            href={contact.emailHref}
            className="font-mono text-sm text-white/70 underline-offset-4 transition-colors hover:text-orange hover:underline"
          >
            {contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}

import { ButtonLink } from "@/components/ui/Button";
import { contact } from "@/lib/site";
import { quickWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";

export function CtaBand({
  title = "Ready when you are.",
  intro = "Tell us what you are planning and we will come back with a clear scope, timeline and quote.",
  topic,
}: {
  title?: string;
  intro?: string;
  topic?: string;
}) {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-x">
        <div className="rv relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-cream px-7 py-12 md:px-14 md:py-16" data-rv>
          <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-orange/10 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="display-md text-ink">{title}</h2>
              <p className="lede mt-4">{intro}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact" size="lg" withArrow>
                Book Your Shoot
              </ButtonLink>
              <ButtonLink
                href={quickWhatsAppUrl(topic)}
                external
                size="lg"
                variant="outline"
              >
                <span className="inline-flex items-center gap-2">
                  <WhatsAppIcon className="size-4" />
                  WhatsApp
                </span>
              </ButtonLink>
            </div>
          </div>

          <div className="relative mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6">
            {contact.phones.map((p) => (
              <a
                key={p.href}
                href={p.href}
                className="font-mono text-sm text-ink-60 transition-colors hover:text-orange"
              >
                {p.label}
              </a>
            ))}
            <a
              href={contact.emailHref}
              className="font-mono text-sm text-ink-60 transition-colors hover:text-orange"
            >
              {contact.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

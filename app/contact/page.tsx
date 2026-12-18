import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { contact } from "@/lib/site";
import { faqs } from "@/data/faqs";
import { quickWhatsAppUrl } from "@/lib/whatsapp";
import { siteMedia } from "@/lib/frames";
import { LoopVideo } from "@/components/ui/LoopVideo";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description:
    "Book a shoot with ADVMEN STUDIO. Send your project details and the enquiry opens straight in WhatsApp — or call us on 9289377758 / 9289377759.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact ADVMEN STUDIO",
    description:
      "Book photography, videography and creative production. Enquiry goes straight to WhatsApp.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact & booking"
        title="Let's plan your"
        accent="production."
        intro="Fill in the brief below and it opens in WhatsApp with everything already written out — or just call us. Either way you will hear back quickly."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-white py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          {/* Form */}
          <div>
            <SectionHeading
              kicker="Shoot enquiry"
              size="md"
              title={<>Tell us about the project</>}
              intro="The more we know up front, the more accurate the quote."
              className="mb-9"
            />
            <InquiryForm />
          </div>

          {/* Side rail */}
          <aside className="flex flex-col gap-6">
            <div className="rv rounded-[var(--radius-card)] border border-line bg-cream p-7" data-rv>
              <h3 className="kicker mb-6 text-orange">Direct lines</h3>

              <ul className="flex flex-col gap-5">
                {contact.phones.map((p, i) => (
                  <li key={p.href}>
                    <a href={p.href} className="group flex items-start gap-3.5">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-orange transition-colors group-hover:bg-orange group-hover:text-white">
                        <Phone className="size-4" strokeWidth={1.8} />
                      </span>
                      <span>
                        <span className="block font-mono text-[0.625rem] uppercase tracking-[0.18em] text-grey">
                          Phone {i + 1}
                        </span>
                        <span className="block text-[0.9375rem] font-medium text-ink transition-colors group-hover:text-orange">
                          {p.label}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}

                <li>
                  <a href={contact.emailHref} className="group flex items-start gap-3.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-orange transition-colors group-hover:bg-orange group-hover:text-white">
                      <Mail className="size-4" strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[0.625rem] uppercase tracking-[0.18em] text-grey">
                        Email
                      </span>
                      <span className="block break-all text-[0.9375rem] font-medium text-ink transition-colors group-hover:text-orange">
                        {contact.email}
                      </span>
                    </span>
                  </a>
                </li>

                <li>
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3.5"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-orange transition-colors group-hover:bg-orange group-hover:text-white">
                      <InstagramIcon className="size-4" />
                    </span>
                    <span>
                      <span className="block font-mono text-[0.625rem] uppercase tracking-[0.18em] text-grey">
                        Instagram
                      </span>
                      <span className="block text-[0.9375rem] font-medium text-ink transition-colors group-hover:text-orange">
                        {contact.instagramHandle}
                      </span>
                    </span>
                  </a>
                </li>
              </ul>

              <a
                href={quickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-orange"
              >
                <WhatsAppIcon className="size-4" />
                Message us on WhatsApp
              </a>
            </div>

            <div className="rv rounded-[var(--radius-card)] border border-line bg-white p-7" data-rv data-rv-delay="80">
              <h3 className="kicker mb-5 text-orange">Good to know</h3>
              <ul className="flex flex-col gap-4 text-[0.875rem] leading-relaxed text-ink-60">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-orange" strokeWidth={1.8} />
                  We shoot in our own production space and on location.
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-orange" strokeWidth={1.8} />
                  Share your preferred date early — production days book out.
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-orange" strokeWidth={1.8} />
                  Prefer to talk it through? Call either number above.
                </li>
              </ul>
            </div>

            <div className="rv relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]" data-rv data-rv-delay="140">
              <LoopVideo
                src={siteMedia.contact.video}
                poster={siteMedia.contact.poster}
                label={siteMedia.contact.alt}
                className="absolute inset-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
              <p className="absolute inset-x-6 bottom-6 font-display text-xl font-bold uppercase leading-tight tracking-[-0.02em] text-white">
                Let&rsquo;s roll.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading
            kicker="Before you book"
            size="md"
            title={
              <>
                Frequently asked
                <br className="hidden lg:block" />{" "}
                <span className="text-orange">questions.</span>
              </>
            }
            intro="Still unsure about something? Ask us directly on WhatsApp."
          />
          <div className="rv" data-rv>
            <Accordion items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}

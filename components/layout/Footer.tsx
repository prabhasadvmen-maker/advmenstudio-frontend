import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { Marquee } from "@/components/ui/Marquee";
import { CopyrightYear } from "@/components/layout/CopyrightYear";
import { contact, navItems, studio } from "@/lib/site";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="border-b border-white/10 py-8">
        <Marquee
          items={[
            "Photography",
            "Videography",
            "Reels",
            "Brand Films",
            "Product Shoots",
            "Event Coverage",
          ]}
          tone="light"
          speed="slow"
        />
      </div>

      <div className="container-x grid gap-14 py-16 md:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:gap-10">
        {/* Brand */}
        <div className="flex flex-col gap-6">
          <Logo variant="light" height={44} />
          <p className="max-w-sm text-sm leading-relaxed text-white/55">
            {studio.description}
          </p>
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs tracking-tight text-white/80 transition-colors hover:border-orange hover:text-orange"
          >
            <InstagramIcon className="size-4" />
            {contact.instagramHandle}
            <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Navigate */}
        <nav aria-label="Footer">
          <h3 className="kicker mb-5 text-orange">Navigate</h3>
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/65 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <nav aria-label="Services">
          <h3 className="kicker mb-5 text-orange">Services</h3>
          <ul className="flex flex-col gap-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="text-sm text-white/65 transition-colors hover:text-white"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h3 className="kicker mb-5 text-orange">Get in touch</h3>
          <ul className="flex flex-col gap-3.5">
            {contact.phones.map((p) => (
              <li key={p.href}>
                <a
                  href={p.href}
                  className="inline-flex items-center gap-2.5 font-mono text-sm text-white/70 transition-colors hover:text-orange"
                >
                  <Phone className="size-4 text-orange" strokeWidth={1.8} />
                  {p.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={contact.emailHref}
                className="inline-flex items-center gap-2.5 break-all font-mono text-sm text-white/70 transition-colors hover:text-orange"
              >
                <Mail className="size-4 shrink-0 text-orange" strokeWidth={1.8} />
                {contact.email}
              </a>
            </li>
          </ul>

          <Link
            href="/contact"
            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-orange px-5 py-3 text-[0.8125rem] font-medium text-white transition-colors hover:bg-[#e85b00]"
          >
            Start your project
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="container-x pointer-events-none select-none pb-6">
        <span
          className="block w-full whitespace-nowrap text-center font-display font-extrabold uppercase leading-[0.9] tracking-[-0.045em] text-white/[0.05]"
          style={{ fontSize: "clamp(1.9rem, 10.4vw, 9.5rem)" }}
          aria-hidden
        >
          Advmen Studio
        </span>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-center md:flex-row md:text-left">
          <p className="font-mono text-[0.6875rem] tracking-[0.1em] text-white/40">
            © <CopyrightYear /> {studio.name}. All rights reserved.
          </p>
          <p className="font-mono text-[0.6875rem] tracking-[0.1em] text-white/40">
            Full-service photography · videography · production
          </p>
        </div>
      </div>
    </footer>
  );
}

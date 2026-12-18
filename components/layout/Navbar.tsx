"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Phone, X, Menu } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { contact, navItems } from "@/lib/site";
import { useScrollLock } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState<"dark" | "light">("light");

  useScrollLock(open);

  // Previous routes can stay mounted (but hidden) in the DOM, so a CSS :has()
  // lookup would see a dark hero that is not on screen. Only count a dark hero
  // that is actually rendered.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const dark = [...document.querySelectorAll<HTMLElement>('[data-nav-tone="dark"]')].some(
        (el) => el.getClientRects().length > 0,
      );
      setTone(dark ? "dark" : "light");
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        setHidden(y > 420 && y > last && y - last > 4);
        last = y;
        frame = 0;
      });
    };

    // Deferred to the next frame so the first measurement is a DOM read,
    // not a synchronous setState inside the effect body.
    const initial = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(initial);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <motion.header
        data-tone={tone}
        initial={false}
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter,border-color] duration-500",
          scrolled || open
            ? "border-b border-line bg-white/90 backdrop-blur-md"
            : "nav-top border-b border-transparent bg-transparent",
        )}
      >
        <nav
          className="container-x flex items-center justify-between gap-6"
          style={{ height: "var(--nav-h)" }}
          aria-label="Primary"
        >
          <Link
            href="/"
            className="relative z-10 shrink-0 transition-opacity hover:opacity-70"
            aria-label="ADVMEN STUDIO — home"
          >
            {/* Both marks are rendered; CSS shows the one that reads against
                whatever the bar is currently sitting on (see .nav-top). */}
            <Logo height={38} priority className="nav-logo-dark" />
            <Logo height={38} priority variant="light" className="nav-logo-light" />
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "group relative inline-flex h-9 items-center rounded-full px-4 text-[0.8125rem] font-medium tracking-tight transition-colors duration-300",
                    isActive(item.href)
                      ? "text-orange"
                      : "text-[var(--nav-fg-soft)] hover:text-[var(--nav-fg)]",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-4 bottom-1 h-px origin-left bg-orange transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isActive(item.href)
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Right cluster */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-4 xl:flex">
              {contact.phones.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  className="group inline-flex items-center gap-1.5 font-mono text-[0.72rem] tracking-[0.06em] text-[var(--nav-fg-mute)] transition-colors hover:text-orange"
                >
                  <Phone className="size-3.5 text-orange" strokeWidth={2} />
                  {p.label}
                </a>
              ))}
            </div>

            <ButtonLink
              href="/contact"
              size="sm"
              withArrow
              className="hidden sm:inline-flex"
            >
              Book Your Shoot
            </ButtonLink>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative z-10 grid size-11 place-items-center rounded-full border border-line bg-white/60 text-ink transition-colors hover:border-ink lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col bg-cream lg:hidden"
          >
            <div
              className="shrink-0"
              style={{ height: "var(--nav-h)" }}
              aria-hidden
            />

            <div className="container-x flex flex-1 flex-col justify-between overflow-y-auto pb-10 pt-6">
              <ul className="flex flex-col">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.12 + i * 0.06, duration: 0.7, ease: EASE }}
                    className="border-b border-line/80"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-baseline justify-between py-4",
                        isActive(item.href) ? "text-orange" : "text-ink",
                      )}
                    >
                      <span className="display-md text-[2rem]">{item.label}</span>
                      <span className="font-mono text-[0.625rem] tracking-[0.2em] text-grey">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.7, ease: EASE }}
                className="mt-10 flex flex-col gap-5"
              >
                <ButtonLink
                  href="/contact"
                  size="lg"
                  withArrow
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  Book Your Shoot
                </ButtonLink>

                <div className="flex flex-col gap-2">
                  {contact.phones.map((p) => (
                    <a
                      key={p.href}
                      href={p.href}
                      className="inline-flex items-center gap-2 font-mono text-sm text-ink-80"
                    >
                      <Phone className="size-4 text-orange" />
                      {p.label}
                    </a>
                  ))}
                  <a
                    href={contact.emailHref}
                    className="font-mono text-sm text-ink-80 underline-offset-4 hover:underline"
                  >
                    {contact.email}
                  </a>
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-sm text-ink-80"
                  >
                    <InstagramIcon className="size-4 text-orange" />
                    {contact.instagramHandle}
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

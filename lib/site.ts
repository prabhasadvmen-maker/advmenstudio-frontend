/**
 * Single source of truth for studio identity, contact details and navigation.
 * Change a value here and it updates everywhere on the site.
 */

export const SITE_URL = "https://advmenstudio.com";

export const studio = {
  name: "ADVMEN STUDIO",
  shortName: "ADVMEN",
  tagline: "We create visual stories.",
  description:
    "ADVMEN STUDIO is a full-service photography, videography and creative production house. We handle end-to-end production for events, products, businesses, brands, creators and digital content.",
} as const;

export const contact = {
  phones: [
    { label: "9289377758", href: "tel:+919289377758", e164: "+919289377758" },
    { label: "9289377759", href: "tel:+919289377759", e164: "+919289377759" },
  ],
  /**
   * NOTE FOR THE STUDIO: this address was supplied as `info@advmenatudio.com`.
   * The spelling "advmenatudio" looks like a typo for "advmenstudio".
   * Confirm it, then correct this single line before going live.
   */
  email: "info@advmenatudio.com",
  emailHref: "mailto:info@advmenatudio.com",
  instagramHandle: "@advmenstudio",
  instagramUrl: "https://www.instagram.com/advmenstudio/",
  /** Primary number used for the WhatsApp booking flow. */
  whatsappNumber: "919289377758",
  whatsappBase: "https://wa.me/919289377758",
} as const;

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Studio Setup", href: "/studio-setup" },
  { label: "Contact", href: "/contact" },
];

/**
 * Demo content flag.
 * While `true`, portfolio projects render a visible "Demo" marker so nothing
 * placeholder is ever mistaken for a real, delivered studio project.
 * Flip to `false` once real assets and project details are in `data/portfolio.ts`.
 */
export const USING_DEMO_PORTFOLIO = true;

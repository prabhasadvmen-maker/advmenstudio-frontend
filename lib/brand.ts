/**
 * Logo wiring.
 *
 * The original ADVMEN STUDIO logo supplied by the studio
 * (public/Advmen studio logo.jpeg) is the only source of truth for the mark —
 * nothing here redraws or reinterprets it. The PNGs below are that same
 * artwork with its white JPEG background keyed out, cropped to the artwork
 * bounds, and — for the light variant — the ink recoloured white so the mark
 * stays legible on the dark sections. The brand orange is untouched.
 *
 * Navigation, mobile menu, footer and preloader all read from here.
 * See public/brand/README.md to regenerate or replace these.
 */

/** Full wordmark, transparent background, for light surfaces. */
export const LOGO_SRC: string | null = "/brand/advmen-logo.png";

/** Same wordmark with white ink, for dark surfaces (footer, dark bands). */
export const LOGO_SRC_LIGHT: string | null = "/brand/advmen-logo-light.png";

/** width ÷ height of the logo file above. */
export const LOGO_ASPECT = 3.394;

/** Square mark (the leading "A") used for the app icon and compact badges. */
export const MARK_SRC = "/brand/advmen-icon.png";

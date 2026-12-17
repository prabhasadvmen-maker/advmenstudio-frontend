export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Optional avatar in /public/images/testimonials */
  avatar?: string;
};

/**
 * REAL TESTIMONIALS ONLY.
 *
 * This array is intentionally empty. Nothing here is invented — no made-up
 * client names, quotes or ratings have been written for this site.
 *
 * Add real, approved client testimonials below and the section on the homepage
 * switches automatically from its "awaiting content" state to a full carousel:
 *
 *   { quote: "…", name: "Client name", role: "Company / event", avatar: "/images/testimonials/name.jpg" }
 */
export const testimonials: Testimonial[] = [];

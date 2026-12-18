/**
 * Site media, taken from real delivered work.
 *
 * Every slot is a short muted loop (the `-preview.mp4` made by
 * `npm run video`) plus its poster frame. There is no stock footage, no stock
 * photography and nothing generated. Photographs are used only where a still
 * is genuinely needed: social cards, poster frames, and the Agrawal's 420
 * packaging stills.
 *
 * Change any slot here and it changes everywhere it is used.
 */

export type Media = {
  /** Short looping preview. */
  video: string;
  /** Poster frame, also used as the still where a picture is required. */
  poster: string;
  alt: string;
};

const clip = (slug: string, alt: string): Media => ({
  video: `/videos/${slug}-preview.mp4`,
  poster: `/images/portfolio/${slug}.jpg`,
  alt,
});

export const siteMedia = {
  /** Social card and the still held behind the 3D hero. */
  hero: clip("chaileela-arera-cinematic", "Masala chai poured at a ChaiLeela outlet"),
  aboutPrimary: clip("chaileela-lake-view-cinematic", "ChaiLeela Lake View during service"),
  aboutInset: clip("chaileela-blue-lagoon", "A Blue Lagoon cooler for a ChaiLeela menu film"),
  homeAbout: clip("chaileela-lake-view-model-march", "ChaiLeela Lake View terrace"),
  homeAboutInset: clip("chaileela-chuna-bhatti-cinematic", "Chai served at ChaiLeela Chuna Bhatti"),
  contact: clip("cold-fuel-cinematic-april", "Cheese Maggi plated for a Cold Fuel menu film"),
  cta: clip("chaileela-elegant-square-cinematic-march", "Food styled for a ChaiLeela menu film"),
  studioHero: clip("cold-fuel-cinematic-02", "A Cold Fuel table set for a shoot"),
} as const;

/** One loop per service. */
export const serviceMedia: Record<string, Media> = {
  events: clip("chaileela-lake-view-cinematic", "A full room at ChaiLeela Lake View"),
  product: clip("agrawal-420-gulab-jamun", "Gulab jamun lit for an Agrawal's 420 product film"),
  business: clip("chaileela-arera-cinematic", "ChaiLeela Arera outlet film"),
  reels: clip("bam-bam-chana-reel-08", "A Bam Bam Chana social reel"),
  youtube: clip("cold-fuel-cinematic-02", "A Cold Fuel table shot for a long-form piece"),
  commercial: clip("chaileela-elegant-square-cinematic-march", "ChaiLeela Elegant Square film"),
};

/** One loop per production stage. */
export const processMedia: Media[] = [
  clip("chaileela-chuna-bhatti-cinematic", "Chai served at ChaiLeela Chuna Bhatti"),
  clip("versori-jewellery-08", "A jewellery set built for a Versori film"),
  clip("cold-fuel-cinematic-april", "Cheese Maggi plated on set for Cold Fuel"),
  clip("chaileela-blue-lagoon", "A graded frame from a ChaiLeela menu film"),
];

/** Loops behind the six capability cards. */
export const capabilityMedia: Media[] = [
  clip("chaileela-arera-cinematic", "ChaiLeela Arera outlet film"),
  clip("bam-bam-chana-reel-08", "A Bam Bam Chana reel"),
  clip("versori-jewellery-05", "A Versori jewellery film"),
  clip("cold-fuel-cinematic-02", "A Cold Fuel table"),
  clip("chaileela-lake-view-cinematic", "ChaiLeela Lake View"),
  clip("chaileela-blue-lagoon", "A ChaiLeela menu film"),
];

/** The three stages on the Studio Setup page. */
export const workflowMedia: Media[] = [
  clip("agrawal-420-gulab-jamun", "Gulab jamun lit on a controlled set"),
  clip("chaileela-lake-view-cinematic", "ChaiLeela Lake View shot on location"),
  clip("chaileela-arera-cinematic", "A graded frame from the ChaiLeela Arera film"),
];

/** Loops for the "From the work" grid on Studio Setup. */
export const studioGridMedia: (Media & { caption: string; span: "tall" | "wide" | "regular" })[] = [
  { ...clip("chaileela-arera-cinematic", "ChaiLeela Arera"), caption: "ChaiLeela, Arera", span: "tall" },
  { ...clip("chaileela-lake-view-cinematic", "ChaiLeela Lake View"), caption: "On location", span: "regular" },
  { ...clip("cold-fuel-cinematic-april", "Cold Fuel menu film"), caption: "Cold Fuel, menu film", span: "wide" },
  { ...clip("agrawal-420-gulab-jamun", "Agrawal's 420 gulab jamun"), caption: "Lit for texture", span: "regular" },
  { ...clip("chaileela-blue-lagoon", "ChaiLeela Blue Lagoon"), caption: "Menu films", span: "regular" },
  { ...clip("bam-bam-chana-reel-08", "Bam Bam Chana reel"), caption: "Bam Bam Chana", span: "tall" },
];

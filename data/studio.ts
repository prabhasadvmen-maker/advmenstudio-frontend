import { capabilityMedia, type Media } from "@/lib/frames";

/**
 * Studio capability content.
 *
 * Deliberately written as capability categories, not equipment specifications.
 * No camera bodies, lens models, wattages or brand names are claimed here —
 * add them only once the studio confirms exactly what it owns.
 */

export type Capability = {
  id: string;
  title: string;
  description: string;
  /** Loop shown behind the card. */
  media: Media;
};

export const capabilities: Capability[] = [
  {
    id: "cameras",
    title: "Professional Camera Setup",
    description:
      "Our own camera bodies and lens selection, chosen to cover everything from tight product macros to wide event coverage.",
    media: capabilityMedia[0],
  },
  {
    id: "rigs",
    title: "Camera Rigs & Support",
    description:
      "Tripods, sliders, gimbals and rigging so the camera can be locked off, floated or moved with intent rather than handheld by default.",
    media: capabilityMedia[1],
  },
  {
    id: "lighting",
    title: "Lighting Equipment",
    description:
      "Continuous and shaped lighting with modifiers, flags and gels — the difference between a photo that was taken and one that was lit.",
    media: capabilityMedia[2],
  },
  {
    id: "audio",
    title: "Audio & Microphone Setup",
    description:
      "Dedicated audio capture rather than camera-mic sound: lavaliers, shotgun mics and monitored recording for interviews and dialogue.",
    media: capabilityMedia[3],
  },
  {
    id: "space",
    title: "Production Environment",
    description:
      "A controlled shooting space with backdrops and set areas, so studio work does not depend on finding a location or waiting on the weather.",
    media: capabilityMedia[4],
  },
  {
    id: "post",
    title: "Edit & Post-Production",
    description:
      "In-house editing, colour and sound. Footage does not leave the team between the shoot and the final delivery.",
    media: capabilityMedia[5],
  },
];

/** Capability statements — no client counts, no years, no project totals. */
export const whyAdvmen = [
  {
    index: "01",
    title: "Our own production facilities",
    body: "A dedicated shooting space means controlled light, controlled sound and a schedule that does not depend on a rented location.",
  },
  {
    index: "02",
    title: "A camera setup we own",
    body: "Our equipment is ours. Nothing is sub-rented at the last minute, and nothing about your shoot depends on availability elsewhere.",
  },
  {
    index: "03",
    title: "Multiple production services",
    body: "Events, product, business promotion, short-form, YouTube and commercial film — handled by one team, with one consistent standard.",
  },
  {
    index: "04",
    title: "Creative execution, not order-taking",
    body: "We come with a point of view: a concept, a shot list and a look, discussed with you before a single frame is shot.",
  },
  {
    index: "05",
    title: "End-to-end workflow",
    body: "Planning, shooting, editing, colour and delivery all happen in-house, so nothing gets lost in a handoff.",
  },
  {
    index: "06",
    title: "Built for business outcomes",
    body: "Content is produced against where it will actually run — a listing, a feed, a campaign, a screen — not just to look good in isolation.",
  },
];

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
  image: string;
  imageAlt: string;
};

export const capabilities: Capability[] = [
  {
    id: "cameras",
    title: "Professional Camera Setup",
    description:
      "Our own camera bodies and lens selection, chosen to cover everything from tight product macros to wide event coverage.",
    image: "/images/studio/camera-body.jpg",
    imageAlt: "Professional camera body in the studio",
  },
  {
    id: "rigs",
    title: "Camera Rigs & Support",
    description:
      "Tripods, sliders, gimbals and rigging so the camera can be locked off, floated or moved with intent rather than handheld by default.",
    image: "/images/studio/camera-rig.jpg",
    imageAlt: "Camera mounted on a professional support rig",
  },
  {
    id: "lighting",
    title: "Lighting Equipment",
    description:
      "Continuous and shaped lighting with modifiers, flags and gels — the difference between a photo that was taken and one that was lit.",
    image: "/images/studio/lighting.jpg",
    imageAlt: "Shaped studio lighting in a production space",
  },
  {
    id: "audio",
    title: "Audio & Microphone Setup",
    description:
      "Dedicated audio capture rather than camera-mic sound: lavaliers, shotgun mics and monitored recording for interviews and dialogue.",
    image: "/images/studio/audio.jpg",
    imageAlt: "Professional microphone set up for recording",
  },
  {
    id: "space",
    title: "Production Environment",
    description:
      "A controlled shooting space with backdrops and set areas, so studio work does not depend on finding a location or waiting on the weather.",
    image: "/images/studio/projection.jpg",
    imageAlt: "Controlled production environment with directional light",
  },
  {
    id: "post",
    title: "Edit & Post-Production",
    description:
      "In-house editing, colour and sound. Footage does not leave the team between the shoot and the final delivery.",
    image: "/images/studio/edit-suite.jpg",
    imageAlt: "Editing timeline during post-production",
  },
];

export type StudioFrame = {
  src: string;
  alt: string;
  caption: string;
  span: "tall" | "wide" | "regular";
};

/** Behind-the-scenes grid shown on the Studio Setup page and homepage section. */
export const studioFrames: StudioFrame[] = [
  {
    src: "/images/studio/lens.jpg",
    alt: "Close detail of a professional camera lens",
    caption: "Glass selection",
    span: "tall",
  },
  {
    src: "/images/studio/behind-the-scenes.jpg",
    alt: "Photographer working during a shoot",
    caption: "On the shoot",
    span: "regular",
  },
  {
    src: "/images/studio/workstation.jpg",
    alt: "Post-production workstation in the studio",
    caption: "Post suite",
    span: "wide",
  },
  {
    src: "/images/studio/slate.jpg",
    alt: "Production clapperboard held before a take",
    caption: "Take one",
    span: "regular",
  },
  {
    src: "/images/studio/camera-rig.jpg",
    alt: "Camera on a tripod rig in a bright studio",
    caption: "Rigged and levelled",
    span: "regular",
  },
  {
    src: "/images/studio/audio.jpg",
    alt: "Microphone prepared for an interview recording",
    caption: "Sound first",
    span: "tall",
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

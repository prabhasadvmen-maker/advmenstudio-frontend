import { serviceMedia } from "@/lib/frames";

export type Service = {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  longDescription: string[];
  image: string;
  imageAlt: string;
  /** Looping preview shown in place of the still wherever there is room. */
  video: string;
  deliverables: string[];
  idealFor: string[];
  formats: string[];
};

export const services: Service[] = [
  {
    slug: "events-and-party-shoots",
    index: "01",
    title: "Events & Party Shoots",
    shortTitle: "Events",
    tagline: "Every moment, covered properly.",
    description:
      "Full photo and video coverage for celebrations, functions, launches and private parties — candid, posed and cinematic.",
    longDescription: [
      "From the first handshake at the entrance to the last song of the night, our team covers your event the way a production crew covers a shoot: planned shot list, assigned angles, and a camera always pointed at the moment that matters.",
      "We shoot candid and directed coverage side by side, so you get the honest reactions as well as the frames you can frame. Coverage can be scaled from a single photographer to a multi-camera crew depending on the size of the event.",
    ],
    image: serviceMedia["events"].poster,
    imageAlt: serviceMedia["events"].alt,
    video: serviceMedia["events"].video,
    deliverables: [
      "Edited high-resolution photo gallery",
      "Highlight film",
      "Short-form social cuts",
      "Same-day teaser on request",
    ],
    idealFor: ["Weddings & functions", "Birthdays & private parties", "Launch events", "Corporate gatherings"],
    formats: ["Photo", "Video", "Reels"],
  },
  {
    slug: "product-photography-and-videography",
    index: "02",
    title: "Product Photography & Videography",
    shortTitle: "Product",
    tagline: "Make the product the hero.",
    description:
      "Controlled studio lighting, clean compositions and motion that makes your product look as good as it is.",
    longDescription: [
      "Product work lives and dies on lighting control. We shoot in a controlled studio environment where every reflection, shadow and highlight is placed deliberately, so your catalogue, listing or ad reads clean at any size.",
      "Alongside stills we produce motion: rotating hero shots, detail macros, unboxing sequences and short loops built for e-commerce pages and paid social placements.",
    ],
    image: serviceMedia["product"].poster,
    imageAlt: serviceMedia["product"].alt,
    video: serviceMedia["product"].video,
    deliverables: [
      "E-commerce ready stills",
      "Lifestyle compositions",
      "Macro & detail frames",
      "Looping product motion",
    ],
    idealFor: ["E-commerce sellers", "D2C brands", "Catalogue refreshes", "Ad creative"],
    formats: ["Photo", "Video", "Macro"],
  },
  {
    slug: "shop-and-business-promotion",
    index: "03",
    title: "Shop & Business Promotion",
    shortTitle: "Business",
    tagline: "Give your business a reason to be seen.",
    description:
      "Promotional photo and video packages that show your space, your team and your offering the way customers should see it.",
    longDescription: [
      "Most local businesses are photographed badly — bad light, wrong angles, no story. We treat a shop, showroom, salon, clinic or restaurant like a set: we light it, stage it, and direct the people in it.",
      "The result is a single shoot that feeds your storefront listings, your website, your print material and a month of social posts.",
    ],
    image: serviceMedia["business"].poster,
    imageAlt: serviceMedia["business"].alt,
    video: serviceMedia["business"].video,
    deliverables: [
      "Interior & exterior photography",
      "Team & founder portraits",
      "Promotional video",
      "Social post pack",
    ],
    idealFor: ["Retail & showrooms", "Restaurants & cafés", "Salons & clinics", "Local services"],
    formats: ["Photo", "Video", "Promo"],
  },
  {
    slug: "reels-and-social-media-content",
    index: "04",
    title: "Reels & Social Media Content",
    shortTitle: "Reels",
    tagline: "Built for the feed, not borrowed from it.",
    description:
      "Vertical-first content shot and cut for Instagram, YouTube Shorts and every other fast-scrolling surface.",
    longDescription: [
      "Short-form is its own craft. It is written for the first second, framed for a vertical screen, and cut to a rhythm. We plan hooks, shoot vertical-native coverage and edit with pacing, captions and sound design that hold attention.",
      "We can produce a single hero reel or shoot a full content day that gives you weeks of posts from one session.",
    ],
    image: serviceMedia["reels"].poster,
    imageAlt: serviceMedia["reels"].alt,
    video: serviceMedia["reels"].video,
    deliverables: [
      "Vertical hero reels",
      "Batch content days",
      "Captions & sound design",
      "Platform-ready exports",
    ],
    idealFor: ["Creators", "Brands", "Local businesses", "Personal branding"],
    formats: ["Vertical", "Short-form", "Batch"],
  },
  {
    slug: "youtube-and-video-production",
    index: "05",
    title: "YouTube & Video Production",
    shortTitle: "YouTube",
    tagline: "Channels that look like they were produced.",
    description:
      "End-to-end video production for creators and channels — multi-camera shoots, clean audio and a complete edit.",
    longDescription: [
      "A YouTube video is a production, not a recording. We bring multi-camera coverage, proper lighting and dedicated audio capture, then take it through a full edit with graphics, colour and sound.",
      "We work episode by episode or on a retainer, keeping look, pacing and branding consistent across a whole channel.",
    ],
    image: serviceMedia["youtube"].poster,
    imageAlt: serviceMedia["youtube"].alt,
    video: serviceMedia["youtube"].video,
    deliverables: [
      "Multi-camera recording",
      "Dedicated audio capture",
      "Full edit, colour & graphics",
      "Thumbnail-ready frames",
    ],
    idealFor: ["YouTube channels", "Podcasts", "Educators & coaches", "Long-form series"],
    formats: ["Multi-cam", "Long-form", "Series"],
  },
  {
    slug: "commercial-and-brand-films",
    index: "06",
    title: "Commercial & Brand Films",
    shortTitle: "Commercial",
    tagline: "A film that carries the brand.",
    description:
      "Scripted, art-directed commercial films and brand stories, produced from concept through final grade.",
    longDescription: [
      "Our commercial work starts on paper: a concept, a script, a shot list and a look. From there we handle casting direction, locations, lighting design, cinematography and the full post pipeline.",
      "The deliverable is a film that can open a campaign, anchor a website or run as paid creative — plus the cutdowns to take it everywhere else.",
    ],
    image: serviceMedia["commercial"].poster,
    imageAlt: serviceMedia["commercial"].alt,
    video: serviceMedia["commercial"].video,
    deliverables: [
      "Concept & script",
      "Art direction & casting support",
      "Cinematography & lighting design",
      "Edit, grade & cutdowns",
    ],
    idealFor: ["Brand campaigns", "Corporate films", "Product launches", "Founder stories"],
    formats: ["Cinematic", "Scripted", "Campaign"],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/** Options used by the enquiry form's service selector. */
export const serviceOptions = [
  ...services.map((s) => s.title),
  "Multiple services / not sure yet",
];

import { USING_DEMO_PORTFOLIO } from "@/lib/site";

export type PortfolioCategory =
  | "events"
  | "product"
  | "business"
  | "reels"
  | "youtube"
  | "commercial";

export type PortfolioItem = {
  slug: string;
  title: string;
  category: PortfolioCategory;
  /** Short line shown on the card. */
  summary: string;
  /** Longer copy used on the project page. */
  about: string[];
  image: string;
  imageAlt: string;
  /** Optional extra frames shown on the project page / lightbox. */
  gallery?: { src: string; alt: string }[];
  /**
   * Optional muted, looping clip used for the hover preview.
   * Drop an .mp4 into /public/videos and reference it here — the grid
   * automatically plays it on hover and falls back to a motion still.
   */
  video?: string;
  orientation: "portrait" | "landscape" | "square";
  /** Deliverables produced for the project. */
  deliverables: string[];
  /** True until replaced by a real, delivered studio project. */
  isDemo: boolean;
};

export const categories: { id: PortfolioCategory | "all"; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "events", label: "Events" },
  { id: "product", label: "Product Shoots" },
  { id: "business", label: "Business Promotions" },
  { id: "reels", label: "Reels" },
  { id: "youtube", label: "YouTube" },
  { id: "commercial", label: "Commercial Films" },
];

const demo = USING_DEMO_PORTFOLIO;

export const portfolio: PortfolioItem[] = [
  {
    slug: "evening-celebration-coverage",
    title: "Evening Celebration Coverage",
    category: "events",
    summary: "Full-day ceremony and reception coverage, cut into a highlight film.",
    about: [
      "A full-day celebration covered end to end — preparations, ceremony, portraits and reception.",
      "Two camera operators worked the room so the candid coverage never stopped while directed portraits were being shot.",
    ],
    image: "/images/portfolio/events-01.jpg",
    imageAlt: "Outdoor celebration ceremony photographed at golden hour",
    gallery: [
      { src: "/images/portfolio/events-04.jpg", alt: "Event decor and table styling" },
      { src: "/images/portfolio/events-03.jpg", alt: "Couple dancing during the reception" },
    ],
    orientation: "landscape",
    deliverables: ["Photo gallery", "Highlight film", "Social cuts"],
    isDemo: demo,
  },
  {
    slug: "live-stage-night",
    title: "Live Stage Night",
    category: "events",
    summary: "Multi-camera coverage of a live music night under stage lighting.",
    about: [
      "Low-light, fast-moving stage coverage shot with fast primes and a locked-off wide.",
      "Delivered as a performance film plus a set of vertical cuts for the artist's channels.",
    ],
    image: "/images/portfolio/events-02.jpg",
    imageAlt: "Live band performing under stage lighting",
    gallery: [{ src: "/images/portfolio/events-05.jpg", alt: "Crowd at a live music event" }],
    orientation: "landscape",
    deliverables: ["Performance film", "Vertical cuts", "Press stills"],
    isDemo: demo,
  },
  {
    slug: "reception-portrait-set",
    title: "Reception Portrait Set",
    category: "events",
    summary: "Directed portraits shot alongside live reception coverage.",
    about: [
      "A compact lighting setup run in parallel with the main coverage so guests could be photographed properly without leaving the party.",
    ],
    image: "/images/portfolio/events-03.jpg",
    imageAlt: "Couple dancing at a reception, photographed with warm light",
    orientation: "portrait",
    deliverables: ["Portrait gallery", "Retouched selects"],
    isDemo: demo,
  },
  {
    slug: "audio-product-campaign",
    title: "Audio Product Campaign",
    category: "product",
    summary: "Studio stills and motion loops for a consumer audio launch.",
    about: [
      "A controlled studio build: black acrylic base, gradient background and a tightly feathered key light to hold the product's edges.",
      "Shot as stills first, then re-rigged on a motorised slider for the motion loops.",
    ],
    image: "/images/portfolio/product-01.jpg",
    imageAlt: "Headphones photographed on a clean studio background",
    gallery: [
      { src: "/images/portfolio/product-06.jpg", alt: "Minimal product styling on a soft background" },
      { src: "/images/portfolio/product-05.jpg", alt: "Sculptural product detail shot" },
    ],
    orientation: "square",
    deliverables: ["Hero stills", "Detail macros", "Motion loops"],
    isDemo: demo,
  },
  {
    slug: "eyewear-studio-set",
    title: "Eyewear Studio Set",
    category: "product",
    summary: "High-key catalogue set built for a clean e-commerce grid.",
    about: [
      "A high-key set designed so every frame drops straight into a product grid without further retouching.",
    ],
    image: "/images/portfolio/product-02.jpg",
    imageAlt: "Eyewear photographed on a bright studio background",
    orientation: "landscape",
    deliverables: ["Catalogue stills", "Cut-outs"],
    isDemo: demo,
  },
  {
    slug: "everyday-carry-still-life",
    title: "Everyday Carry Still Life",
    category: "product",
    summary: "Textural still-life work for a lifestyle goods range.",
    about: [
      "Soft directional light and natural textures, styled to sit between catalogue and editorial.",
    ],
    image: "/images/portfolio/product-03.jpg",
    imageAlt: "Lifestyle bag photographed as a styled still life",
    gallery: [{ src: "/images/portfolio/product-04.jpg", alt: "Dark styled product flat lay" }],
    orientation: "portrait",
    deliverables: ["Styled stills", "Flat lays"],
    isDemo: demo,
  },
  {
    slug: "retail-store-refresh",
    title: "Retail Store Refresh",
    category: "business",
    summary: "A full visual refresh for a retail space — interiors, team and product.",
    about: [
      "One shooting day covering the storefront, interiors, staff portraits and product details.",
      "Output was packaged for listings, the website and a month of scheduled social posts.",
    ],
    image: "/images/portfolio/business-01.jpg",
    imageAlt: "Retail store interior photographed for a business campaign",
    gallery: [
      { src: "/images/portfolio/business-05.jpg", alt: "Clothing display inside a retail store" },
      { src: "/images/portfolio/business-02.jpg", alt: "Illuminated shop signage at night" },
    ],
    orientation: "landscape",
    deliverables: ["Interior photography", "Team portraits", "Social pack"],
    isDemo: demo,
  },
  {
    slug: "storefront-at-night",
    title: "Storefront At Night",
    category: "business",
    summary: "Night exteriors and signage photography for a local business.",
    about: [
      "Shot at blue hour so the signage reads bright without blowing out the surrounding street.",
    ],
    image: "/images/portfolio/business-02.jpg",
    imageAlt: "Neon open sign glowing in a shop window",
    orientation: "portrait",
    deliverables: ["Exterior stills", "Signage details"],
    isDemo: demo,
  },
  {
    slug: "neighbourhood-kitchen-promo",
    title: "Neighbourhood Kitchen Promo",
    category: "business",
    summary: "Promotional film and stills for a food business.",
    about: [
      "A short promotional film built around the kitchen's own rhythm, plus a stills set for delivery platforms.",
    ],
    image: "/images/portfolio/business-03.jpg",
    imageAlt: "Neon restaurant signage photographed at night",
    gallery: [{ src: "/images/portfolio/business-04.jpg", alt: "Interior of a styled service space" }],
    orientation: "landscape",
    deliverables: ["Promo film", "Menu stills"],
    isDemo: demo,
  },
  {
    slug: "vertical-content-day",
    title: "Vertical Content Day",
    category: "reels",
    summary: "One shooting day, thirty vertical assets.",
    about: [
      "A batch content day: multiple outfit and set changes shot vertical-native, then cut into a month of scheduled posts.",
    ],
    image: "/images/portfolio/reels-01.jpg",
    imageAlt: "Social media content being reviewed on a mobile phone",
    gallery: [{ src: "/images/portfolio/reels-03.jpg", alt: "Portrait frame from a content day" }],
    orientation: "portrait",
    deliverables: ["30 vertical cuts", "Captions", "Scheduling pack"],
    isDemo: demo,
  },
  {
    slug: "launch-week-social-campaign",
    title: "Launch Week Social Campaign",
    category: "reels",
    summary: "A five-day rollout of short-form content built around one launch.",
    about: [
      "Hook-first scripting, vertical coverage and a consistent grade so the whole week reads as one campaign.",
    ],
    image: "/images/portfolio/reels-02.jpg",
    imageAlt: "Social platform icons on a dark background",
    gallery: [{ src: "/images/portfolio/reels-04.jpg", alt: "Social messaging icons" }],
    orientation: "square",
    deliverables: ["Campaign reels", "Story frames"],
    isDemo: demo,
  },
  {
    slug: "creator-channel-setup",
    title: "Creator Channel Setup",
    category: "youtube",
    summary: "A repeatable multi-camera setup built for a weekly channel.",
    about: [
      "We designed a lighting and camera setup the creator could repeat weekly, then produced the first block of episodes with it.",
    ],
    image: "/images/portfolio/youtube-01.jpg",
    imageAlt: "Creator desk setup lit for video recording",
    gallery: [{ src: "/images/portfolio/youtube-03.jpg", alt: "Editing workstation during post-production" }],
    orientation: "landscape",
    deliverables: ["Setup design", "Episode production", "Full edit"],
    isDemo: demo,
  },
  {
    slug: "long-form-episode-block",
    title: "Long-Form Episode Block",
    category: "youtube",
    summary: "Four long-form episodes produced in a single studio block.",
    about: [
      "Shooting several episodes in one block keeps the look identical and cuts the per-episode cost significantly.",
    ],
    image: "/images/portfolio/youtube-02.jpg",
    imageAlt: "Video platform interface on a screen",
    gallery: [{ src: "/images/portfolio/youtube-04.jpg", alt: "Editing timeline on a dark interface" }],
    orientation: "landscape",
    deliverables: ["4 episodes", "Graphics package", "Thumbnail frames"],
    isDemo: demo,
  },
  {
    slug: "brand-film-no-01",
    title: "Brand Film No. 01",
    category: "commercial",
    summary: "A scripted brand film, concept through final grade.",
    about: [
      "Developed from a one-page concept into a shot-listed shoot, then finished with a bespoke colour grade and sound mix.",
      "Delivered as a hero film with social cutdowns in three aspect ratios.",
    ],
    image: "/images/portfolio/commercial-01.jpg",
    imageAlt: "Projector beam cutting through a dark studio",
    gallery: [
      { src: "/images/portfolio/commercial-04.jpg", alt: "Lighting corridor on a film set" },
      { src: "/images/portfolio/commercial-05.jpg", alt: "Clapperboard held on set" },
    ],
    orientation: "landscape",
    deliverables: ["Hero film", "Cutdowns", "Stills set"],
    isDemo: demo,
  },
  {
    slug: "product-launch-spot",
    title: "Product Launch Spot",
    category: "commercial",
    summary: "A thirty-second launch spot built for paid placement.",
    about: [
      "Tight, product-led and cut to land its message inside the first five seconds.",
    ],
    image: "/images/portfolio/commercial-02.jpg",
    imageAlt: "Film clapperboard styled on a bright background",
    orientation: "square",
    deliverables: ["30s spot", "15s & 6s cutdowns"],
    isDemo: demo,
  },
  {
    slug: "screening-room-teaser",
    title: "Screening Room Teaser",
    category: "commercial",
    summary: "A cinematic teaser produced for an in-room première.",
    about: [
      "Graded for a projected screening rather than a phone — wider contrast range and a slower cut.",
    ],
    image: "/images/portfolio/commercial-03.jpg",
    imageAlt: "Empty cinema seats lit in red",
    orientation: "portrait",
    deliverables: ["Teaser film", "Projection master"],
    isDemo: demo,
  },
];

export const portfolioBySlug = (slug: string) => portfolio.find((p) => p.slug === slug);

export const portfolioByCategory = (category: PortfolioCategory | "all") =>
  category === "all" ? portfolio : portfolio.filter((p) => p.category === category);

export const categoryLabel = (id: PortfolioCategory) =>
  categories.find((c) => c.id === id)?.label ?? id;

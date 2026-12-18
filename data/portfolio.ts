export type PortfolioCategory =
  | "events"
  | "product"
  | "business"
  | "reels"
  | "youtube"
  | "commercial";

/** One delivered video piece inside a project. */
export type PortfolioClip = {
  title: string;
  /**
   * Optional subheading this clip sits under on the project page — an outlet,
   * a month, a product line. Projects with thirty-odd films read as a wall of
   * tiles without it. Clips keep their array order within a group.
   */
  group?: string;
  /** Web-encoded version with audio, played on the project page. */
  src: string;
  /** Poster frame. */
  poster: string;
};

export type PortfolioItem = {
  slug: string;
  title: string;
  category: PortfolioCategory;
  /** The client this was delivered for. Only set on real, delivered work. */
  client?: string;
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
  /**
   * The delivered video pieces, played on the project page.
   * Produced from the masters with `npm run video` — see scripts/encode-video.mjs.
   */
  clips?: PortfolioClip[];
  orientation: "portrait" | "landscape" | "square" | "reel";
  /** Deliverables produced for the project. */
  deliverables: string[];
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

export const portfolio: PortfolioItem[] = [
  {
    slug: "chaileela-bhopal-outlet-content",
    title: "ChaiLeela — Bhopal outlet content",
    client: "ChaiLeela, Bhopal & Sehore",
    category: "business",
    summary:
      "A rolling content programme for a cafe chain: an outlet film, a model-led reel and menu films for every branch, reshot as the menu changed through the year.",
    about: [
      "ChaiLeela runs six outlets across Bhopal and Sehore. Each one needed to look like the same brand while still showing its own room, its own light and its own regulars.",
      "We shoot each outlet twice a year, so the March and May sets sit side by side here. Every branch gets a cinematic outlet film that sells the space, a model-led reel that puts a person in it, and short menu films for whatever is new on the counter.",
      "Everything is cut vertical for Instagram, where the outlets actually post.",
    ],
    image: "/images/portfolio/chaileela-arera-cinematic.jpg",
    imageAlt: "ChaiLeela — Bhopal outlet content — frame from the delivered films",
    video: "/videos/chaileela-arera-cinematic-preview.mp4",
    clips: [
      {
        title: "Outlet film (March)",
        group: "Arera",
        src: "/videos/chaileela-arera-cinematic.mp4",
        poster: "/images/portfolio/chaileela-arera-cinematic.jpg",
      },
      {
        title: "Model reel (March)",
        group: "Arera",
        src: "/videos/chaileela-arera-model-march.mp4",
        poster: "/images/portfolio/chaileela-arera-model-march.jpg",
      },
      {
        title: "Outlet film (May)",
        group: "Arera",
        src: "/videos/chaileela-arera-cinematic-may.mp4",
        poster: "/images/portfolio/chaileela-arera-cinematic-may.jpg",
      },
      {
        title: "Voiceover reel (May)",
        group: "Arera",
        src: "/videos/chaileela-arera-voiceover-may.mp4",
        poster: "/images/portfolio/chaileela-arera-voiceover-may.jpg",
      },
      {
        title: "Outlet film (March)",
        group: "Bawadiya Kalan",
        src: "/videos/chaileela-bawadiya-kalan-cinematic-march.mp4",
        poster: "/images/portfolio/chaileela-bawadiya-kalan-cinematic-march.jpg",
      },
      {
        title: "Model reel (March)",
        group: "Bawadiya Kalan",
        src: "/videos/chaileela-bawadiya-kalan-model-march.mp4",
        poster: "/images/portfolio/chaileela-bawadiya-kalan-model-march.jpg",
      },
      {
        title: "Outlet film (May)",
        group: "Bawadiya Kalan",
        src: "/videos/chaileela-bawadiya-kalan-cinematic.mp4",
        poster: "/images/portfolio/chaileela-bawadiya-kalan-cinematic.jpg",
      },
      {
        title: "Model reel (May)",
        group: "Bawadiya Kalan",
        src: "/videos/chaileela-bawadiya-kalan-model-may.mp4",
        poster: "/images/portfolio/chaileela-bawadiya-kalan-model-may.jpg",
      },
      {
        title: "Outlet film (March)",
        group: "Chuna Bhatti",
        src: "/videos/chaileela-chuna-bhatti-cinematic-march.mp4",
        poster: "/images/portfolio/chaileela-chuna-bhatti-cinematic-march.jpg",
      },
      {
        title: "Model reel (March)",
        group: "Chuna Bhatti",
        src: "/videos/chaileela-chuna-bhatti-model-march.mp4",
        poster: "/images/portfolio/chaileela-chuna-bhatti-model-march.jpg",
      },
      {
        title: "Outlet film (May)",
        group: "Chuna Bhatti",
        src: "/videos/chaileela-chuna-bhatti-cinematic.mp4",
        poster: "/images/portfolio/chaileela-chuna-bhatti-cinematic.jpg",
      },
      {
        title: "Model reel (May)",
        group: "Chuna Bhatti",
        src: "/videos/chaileela-chuna-bhatti-model-may.mp4",
        poster: "/images/portfolio/chaileela-chuna-bhatti-model-may.jpg",
      },
      {
        title: "Text-led reel (May)",
        group: "Chuna Bhatti",
        src: "/videos/chaileela-chuna-bhatti-text-may.mp4",
        poster: "/images/portfolio/chaileela-chuna-bhatti-text-may.jpg",
      },
      {
        title: "Outlet film (March)",
        group: "Elegant Square",
        src: "/videos/chaileela-elegant-square-cinematic-march.mp4",
        poster: "/images/portfolio/chaileela-elegant-square-cinematic-march.jpg",
      },
      {
        title: "Model reel (March)",
        group: "Elegant Square",
        src: "/videos/chaileela-elegant-square-model-march.mp4",
        poster: "/images/portfolio/chaileela-elegant-square-model-march.jpg",
      },
      {
        title: "Outlet film (May)",
        group: "Elegant Square",
        src: "/videos/chaileela-elegant-square-cinematic.mp4",
        poster: "/images/portfolio/chaileela-elegant-square-cinematic.jpg",
      },
      {
        title: "Model reel (May)",
        group: "Elegant Square",
        src: "/videos/chaileela-elegant-square-model-may.mp4",
        poster: "/images/portfolio/chaileela-elegant-square-model-may.jpg",
      },
      {
        title: "Model reel (March)",
        group: "Lake View",
        src: "/videos/chaileela-lake-view-model-march.mp4",
        poster: "/images/portfolio/chaileela-lake-view-model-march.jpg",
      },
      {
        title: "Outlet film (May)",
        group: "Lake View",
        src: "/videos/chaileela-lake-view-cinematic.mp4",
        poster: "/images/portfolio/chaileela-lake-view-cinematic.jpg",
      },
      {
        title: "Mother's Day reel (May)",
        group: "Lake View",
        src: "/videos/chaileela-lake-view-mom-reel-may.mp4",
        poster: "/images/portfolio/chaileela-lake-view-mom-reel-may.jpg",
      },
      {
        title: "Outlet film",
        group: "Sehore",
        src: "/videos/chaileela-sehore-cinematic.mp4",
        poster: "/images/portfolio/chaileela-sehore-cinematic.jpg",
      },
      {
        title: "Model reel 1",
        group: "Sehore",
        src: "/videos/chaileela-sehore-model-01.mp4",
        poster: "/images/portfolio/chaileela-sehore-model-01.jpg",
      },
      {
        title: "Model reel 2",
        group: "Sehore",
        src: "/videos/chaileela-sehore-model-02.mp4",
        poster: "/images/portfolio/chaileela-sehore-model-02.jpg",
      },
      {
        title: "Model reel 3",
        group: "Sehore",
        src: "/videos/chaileela-sehore-model-03.mp4",
        poster: "/images/portfolio/chaileela-sehore-model-03.jpg",
      },
      {
        title: "Cheese cake",
        group: "Menu films",
        src: "/videos/chaileela-cheese-cake.mp4",
        poster: "/images/portfolio/chaileela-cheese-cake.jpg",
      },
      {
        title: "Palak patta chaat",
        group: "Menu films",
        src: "/videos/chaileela-palak-patta-chaat.mp4",
        poster: "/images/portfolio/chaileela-palak-patta-chaat.jpg",
      },
      {
        title: "Sprout salad",
        group: "Menu films",
        src: "/videos/chaileela-sprout-salad.mp4",
        poster: "/images/portfolio/chaileela-sprout-salad.jpg",
      },
      {
        title: "Blue Lagoon",
        group: "Menu films",
        src: "/videos/chaileela-blue-lagoon.mp4",
        poster: "/images/portfolio/chaileela-blue-lagoon.jpg",
      },
      {
        title: "Corn, bedmi poori & four-cheese pizza",
        group: "Menu films",
        src: "/videos/chaileela-corn-bedmi-poori-pizza.mp4",
        poster: "/images/portfolio/chaileela-corn-bedmi-poori-pizza.jpg",
      },
    ],
    orientation: "reel",
    deliverables: [
      "Outlet films for six branches",
      "Model-led reels",
      "Menu and new-dish films",
      "Voiceover and text-led cuts",
      "Vertical masters for Instagram",
    ],
  },
  {
    slug: "versori-jewellery-indore",
    title: "Versori Jewellery — Indore",
    client: "Versori Jewellery, Indore",
    category: "product",
    summary:
      "Twenty jewellery films shot to hold up at the scale people actually look at jewellery: close, slow and lit for metal.",
    about: [
      "Jewellery is unforgiving on camera. Gold goes orange, stones go flat, and every fingerprint shows. The shoot was built around controlling reflections rather than adding light.",
      "Twenty short films came out of the session, each one giving a piece enough time on screen to be judged properly.",
    ],
    image: "/images/portfolio/versori-jewellery-01.jpg",
    imageAlt: "Versori Jewellery — Indore — frame from the delivered films",
    video: "/videos/versori-jewellery-01-preview.mp4",
    clips: [
      {
        title: "Jewellery film 01",
        src: "/videos/versori-jewellery-01.mp4",
        poster: "/images/portfolio/versori-jewellery-01.jpg",
      },
      {
        title: "Jewellery film 02",
        src: "/videos/versori-jewellery-02.mp4",
        poster: "/images/portfolio/versori-jewellery-02.jpg",
      },
      {
        title: "Jewellery film 03",
        src: "/videos/versori-jewellery-03.mp4",
        poster: "/images/portfolio/versori-jewellery-03.jpg",
      },
      {
        title: "Jewellery film 04",
        src: "/videos/versori-jewellery-04.mp4",
        poster: "/images/portfolio/versori-jewellery-04.jpg",
      },
      {
        title: "Jewellery film 05",
        src: "/videos/versori-jewellery-05.mp4",
        poster: "/images/portfolio/versori-jewellery-05.jpg",
      },
      {
        title: "Jewellery film 06",
        src: "/videos/versori-jewellery-06.mp4",
        poster: "/images/portfolio/versori-jewellery-06.jpg",
      },
      {
        title: "Jewellery film 07",
        src: "/videos/versori-jewellery-07.mp4",
        poster: "/images/portfolio/versori-jewellery-07.jpg",
      },
      {
        title: "Jewellery film 08",
        src: "/videos/versori-jewellery-08.mp4",
        poster: "/images/portfolio/versori-jewellery-08.jpg",
      },
      {
        title: "Jewellery film 09",
        src: "/videos/versori-jewellery-09.mp4",
        poster: "/images/portfolio/versori-jewellery-09.jpg",
      },
      {
        title: "Jewellery film 10",
        src: "/videos/versori-jewellery-10.mp4",
        poster: "/images/portfolio/versori-jewellery-10.jpg",
      },
      {
        title: "Jewellery film 11",
        src: "/videos/versori-jewellery-11.mp4",
        poster: "/images/portfolio/versori-jewellery-11.jpg",
      },
      {
        title: "Jewellery film 12",
        src: "/videos/versori-jewellery-12.mp4",
        poster: "/images/portfolio/versori-jewellery-12.jpg",
      },
      {
        title: "Jewellery film 13",
        src: "/videos/versori-jewellery-13.mp4",
        poster: "/images/portfolio/versori-jewellery-13.jpg",
      },
      {
        title: "Jewellery film 14",
        src: "/videos/versori-jewellery-14.mp4",
        poster: "/images/portfolio/versori-jewellery-14.jpg",
      },
      {
        title: "Jewellery film 15",
        src: "/videos/versori-jewellery-15.mp4",
        poster: "/images/portfolio/versori-jewellery-15.jpg",
      },
      {
        title: "Jewellery film 16",
        src: "/videos/versori-jewellery-16.mp4",
        poster: "/images/portfolio/versori-jewellery-16.jpg",
      },
      {
        title: "Jewellery film 17",
        src: "/videos/versori-jewellery-17.mp4",
        poster: "/images/portfolio/versori-jewellery-17.jpg",
      },
      {
        title: "Jewellery film 18",
        src: "/videos/versori-jewellery-18.mp4",
        poster: "/images/portfolio/versori-jewellery-18.jpg",
      },
      {
        title: "Jewellery film 19",
        src: "/videos/versori-jewellery-19.mp4",
        poster: "/images/portfolio/versori-jewellery-19.jpg",
      },
      {
        title: "Jewellery film 20",
        src: "/videos/versori-jewellery-20.mp4",
        poster: "/images/portfolio/versori-jewellery-20.jpg",
      },
    ],
    orientation: "reel",
    deliverables: [
      "20 jewellery films",
      "Macro and detail coverage",
      "Vertical masters for social",
    ],
  },
  {
    slug: "mridang-ethnics-social",
    title: "Mridang Ethnics — social series",
    client: "Mridang Ethnics, Indore",
    category: "reels",
    summary:
      "An ongoing social series for an ethnic-wear label — a steady run of reels shot month after month so the feed never runs dry.",
    about: [
      "Mridang Ethnics needed volume, not one hero film. The brief was a repeatable shoot day that produces a month of posts.",
      "We built a format we could run again: the same lighting setup, the same cutting rhythm, new garments. The January run and the February run are both here, which is the point — it reads as a series, not a one-off.",
    ],
    image: "/images/portfolio/mridang-sm-01.jpg",
    imageAlt: "Mridang Ethnics — social series — frame from the delivered films",
    video: "/videos/mridang-sm-01-preview.mp4",
    clips: [
      {
        title: "Social film 01",
        group: "January series",
        src: "/videos/mridang-sm-01.mp4",
        poster: "/images/portfolio/mridang-sm-01.jpg",
      },
      {
        title: "Social film 02",
        group: "January series",
        src: "/videos/mridang-sm-02.mp4",
        poster: "/images/portfolio/mridang-sm-02.jpg",
      },
      {
        title: "Social film 03",
        group: "January series",
        src: "/videos/mridang-sm-03.mp4",
        poster: "/images/portfolio/mridang-sm-03.jpg",
      },
      {
        title: "Social film 04",
        group: "January series",
        src: "/videos/mridang-sm-04.mp4",
        poster: "/images/portfolio/mridang-sm-04.jpg",
      },
      {
        title: "Social film 05",
        group: "January series",
        src: "/videos/mridang-sm-05.mp4",
        poster: "/images/portfolio/mridang-sm-05.jpg",
      },
      {
        title: "Social film 06",
        group: "January series",
        src: "/videos/mridang-sm-06.mp4",
        poster: "/images/portfolio/mridang-sm-06.jpg",
      },
      {
        title: "Social film 07",
        group: "January series",
        src: "/videos/mridang-sm-07.mp4",
        poster: "/images/portfolio/mridang-sm-07.jpg",
      },
      {
        title: "Social film 08",
        group: "January series",
        src: "/videos/mridang-sm-08.mp4",
        poster: "/images/portfolio/mridang-sm-08.jpg",
      },
      {
        title: "Social film 09",
        group: "January series",
        src: "/videos/mridang-sm-09.mp4",
        poster: "/images/portfolio/mridang-sm-09.jpg",
      },
      {
        title: "Social film 10",
        group: "January series",
        src: "/videos/mridang-sm-10.mp4",
        poster: "/images/portfolio/mridang-sm-10.jpg",
      },
      {
        title: "Social film 11",
        group: "January series",
        src: "/videos/mridang-sm-11.mp4",
        poster: "/images/portfolio/mridang-sm-11.jpg",
      },
      {
        title: "Social film 12",
        group: "January series",
        src: "/videos/mridang-sm-12.mp4",
        poster: "/images/portfolio/mridang-sm-12.jpg",
      },
      {
        title: "Social film 01",
        group: "February series",
        src: "/videos/mridang-sm-feb-01.mp4",
        poster: "/images/portfolio/mridang-sm-feb-01.jpg",
      },
      {
        title: "Social film 02",
        group: "February series",
        src: "/videos/mridang-sm-feb-02.mp4",
        poster: "/images/portfolio/mridang-sm-feb-02.jpg",
      },
      {
        title: "Social film 03",
        group: "February series",
        src: "/videos/mridang-sm-feb-03.mp4",
        poster: "/images/portfolio/mridang-sm-feb-03.jpg",
      },
      {
        title: "Social film 04",
        group: "February series",
        src: "/videos/mridang-sm-feb-04.mp4",
        poster: "/images/portfolio/mridang-sm-feb-04.jpg",
      },
      {
        title: "Social film 05",
        group: "February series",
        src: "/videos/mridang-sm-feb-05.mp4",
        poster: "/images/portfolio/mridang-sm-feb-05.jpg",
      },
      {
        title: "Social film 06",
        group: "February series",
        src: "/videos/mridang-sm-feb-06.mp4",
        poster: "/images/portfolio/mridang-sm-feb-06.jpg",
      },
      {
        title: "Social film 07",
        group: "February series",
        src: "/videos/mridang-sm-feb-07.mp4",
        poster: "/images/portfolio/mridang-sm-feb-07.jpg",
      },
      {
        title: "Social film 08",
        group: "February series",
        src: "/videos/mridang-sm-feb-08.mp4",
        poster: "/images/portfolio/mridang-sm-feb-08.jpg",
      },
      {
        title: "Kurta film 01",
        group: "Kurta collection",
        src: "/videos/mridang-kurta-01.mp4",
        poster: "/images/portfolio/mridang-kurta-01.jpg",
      },
      {
        title: "Kurta film 02",
        group: "Kurta collection",
        src: "/videos/mridang-kurta-02.mp4",
        poster: "/images/portfolio/mridang-kurta-02.jpg",
      },
      {
        title: "Kurta film 03",
        group: "Kurta collection",
        src: "/videos/mridang-kurta-03.mp4",
        poster: "/images/portfolio/mridang-kurta-03.jpg",
      },
      {
        title: "Kurta film 04",
        group: "Kurta collection",
        src: "/videos/mridang-kurta-04.mp4",
        poster: "/images/portfolio/mridang-kurta-04.jpg",
      },
      {
        title: "Kurta film 05",
        group: "Kurta collection",
        src: "/videos/mridang-kurta-05.mp4",
        poster: "/images/portfolio/mridang-kurta-05.jpg",
      },
      {
        title: "Kurta film 06",
        group: "Kurta collection",
        src: "/videos/mridang-kurta-06.mp4",
        poster: "/images/portfolio/mridang-kurta-06.jpg",
      },
      {
        title: "Kurta film 07",
        group: "Kurta collection",
        src: "/videos/mridang-kurta-07.mp4",
        poster: "/images/portfolio/mridang-kurta-07.jpg",
      },
      {
        title: "Kurta film 08",
        group: "Kurta collection",
        src: "/videos/mridang-kurta-08.mp4",
        poster: "/images/portfolio/mridang-kurta-08.jpg",
      },
      {
        title: "Kurta film 09",
        group: "Kurta collection",
        src: "/videos/mridang-kurta-09.mp4",
        poster: "/images/portfolio/mridang-kurta-09.jpg",
      },
      {
        title: "Kurta film 10",
        group: "Kurta collection",
        src: "/videos/mridang-kurta-10.mp4",
        poster: "/images/portfolio/mridang-kurta-10.jpg",
      },
      {
        title: "Kurta film 11",
        group: "Kurta collection",
        src: "/videos/mridang-kurta-11.mp4",
        poster: "/images/portfolio/mridang-kurta-11.jpg",
      },
      {
        title: "Kurta film — final cut",
        group: "Kurta collection",
        src: "/videos/mridang-kurta-final-01.mp4",
        poster: "/images/portfolio/mridang-kurta-final-01.jpg",
      },
    ],
    orientation: "reel",
    deliverables: [
      "Monthly reel series",
      "Repeatable shoot-day format",
      "Garment-led styling coverage",
      "Vertical masters for Instagram",
    ],
  },
  {
    slug: "agrawal-420-mithai-films",
    title: "Agrawal's 420 — mithai films",
    client: "Agrawal's 420",
    category: "product",
    summary:
      "A film for each sweet on the counter — anjeer, kaju katli, besan ladoo, rasgulla, gulab jamun — plus a packaging stills set, shot so the texture reads before the label does.",
    about: [
      "Sweets photograph badly when they are lit flatly: ghee goes grey and sugar work disappears. Each item was lit for its own surface, so nuts stay sharp and syrup stays wet.",
      "Seven films cover the range. The stills set is a separate packaging shoot built around the kaju katli box, working through angles and backgrounds so the brand has options for the carton, the menu card and the feed.",
    ],
    image: "/images/portfolio/agrawal-420-still-04.jpg",
    imageAlt: "Agrawal's 420 — mithai films — frame from the delivered films",
    gallery: [
      { src: "/images/portfolio/agrawal-420-still-04.jpg", alt: "Agrawal's 420 — mithai films — still 04" },
      { src: "/images/portfolio/agrawal-420-still-01.jpg", alt: "Agrawal's 420 — mithai films — still 01" },
      { src: "/images/portfolio/agrawal-420-still-07.jpg", alt: "Agrawal's 420 — mithai films — still 07" },
      { src: "/images/portfolio/agrawal-420-still-11.jpg", alt: "Agrawal's 420 — mithai films — still 11" },
      { src: "/images/portfolio/agrawal-420-still-13.jpg", alt: "Agrawal's 420 — mithai films — still 13" },
      { src: "/images/portfolio/agrawal-420-still-14.jpg", alt: "Agrawal's 420 — mithai films — still 14" },
      { src: "/images/portfolio/agrawal-420-still-16.jpg", alt: "Agrawal's 420 — mithai films — still 16" },
      { src: "/images/portfolio/agrawal-420-still-18.jpg", alt: "Agrawal's 420 — mithai films — still 18" },
    ],
    video: "/videos/agrawal-420-anjeer-dryfruit-preview.mp4",
    clips: [
      {
        title: "Anjeer dry fruit",
        src: "/videos/agrawal-420-anjeer-dryfruit.mp4",
        poster: "/images/portfolio/agrawal-420-anjeer-dryfruit.jpg",
      },
      {
        title: "Assorted dry fruit",
        src: "/videos/agrawal-420-assorted-dry-fruit.mp4",
        poster: "/images/portfolio/agrawal-420-assorted-dry-fruit.jpg",
      },
      {
        title: "Besan ladoo",
        src: "/videos/agrawal-420-besan-ladoo.mp4",
        poster: "/images/portfolio/agrawal-420-besan-ladoo.jpg",
      },
      {
        title: "Dry fruit besan ladoo",
        src: "/videos/agrawal-420-dryfruit-besan-ladoo.mp4",
        poster: "/images/portfolio/agrawal-420-dryfruit-besan-ladoo.jpg",
      },
      {
        title: "Gulab jamun",
        src: "/videos/agrawal-420-gulab-jamun.mp4",
        poster: "/images/portfolio/agrawal-420-gulab-jamun.jpg",
      },
    ],
    orientation: "reel",
    deliverables: [
      "Film per sweet",
      "Kaju katli packaging stills",
      "Texture and macro coverage",
      "Vertical masters for social",
    ],
  },
  {
    slug: "cold-fuel-cafe-reels",
    title: "Cold Fuel — cafe content",
    client: "Cold Fuel",
    category: "business",
    summary:
      "Menu films, model-led reels and voiceover cuts for a cafe — the working set a food brand needs to post through a season.",
    about: [
      "Cold Fuel needed content that could carry a month of posting without repeating itself, so the set mixes formats deliberately.",
      "Cinematic menu films do the appetite work, model reels put people in the room, and the voiceover cuts carry offers and new items.",
    ],
    image: "/images/portfolio/cold-fuel-cinematic-02.jpg",
    imageAlt: "Cold Fuel — cafe content — frame from the delivered films",
    video: "/videos/cold-fuel-cinematic-april-preview.mp4",
    clips: [
      {
        title: "Cheese Maggi",
        group: "Menu films",
        src: "/videos/cold-fuel-cinematic-april.mp4",
        poster: "/images/portfolio/cold-fuel-cinematic-april.jpg",
      },
      {
        title: "Cafe table",
        group: "Menu films",
        src: "/videos/cold-fuel-cinematic-02.mp4",
        poster: "/images/portfolio/cold-fuel-cinematic-02.jpg",
      },
      {
        title: "April script",
        group: "Voiceover & script reels",
        src: "/videos/cold-fuel-april-script-01.mp4",
        poster: "/images/portfolio/cold-fuel-april-script-01.jpg",
      },
      {
        title: "Model reel 1",
        group: "Model reels",
        src: "/videos/cold-fuel-reel-01.mp4",
        poster: "/images/portfolio/cold-fuel-reel-01.jpg",
      },
      {
        title: "Model reel 2",
        group: "Model reels",
        src: "/videos/cold-fuel-model-reel-02.mp4",
        poster: "/images/portfolio/cold-fuel-model-reel-02.jpg",
      },
      {
        title: "Model reel 3",
        group: "Model reels",
        src: "/videos/cold-fuel-model-reel-03.mp4",
        poster: "/images/portfolio/cold-fuel-model-reel-03.jpg",
      },
      {
        title: "Model reel 4",
        group: "Model reels",
        src: "/videos/cold-fuel-model-reel-04.mp4",
        poster: "/images/portfolio/cold-fuel-model-reel-04.jpg",
      },
      {
        title: "Model reel 5",
        group: "Model reels",
        src: "/videos/cold-fuel-model-reel-05.mp4",
        poster: "/images/portfolio/cold-fuel-model-reel-05.jpg",
      },
      {
        title: "Voiceover 1",
        group: "Voiceover & script reels",
        src: "/videos/cold-fuel-voice-reel-01.mp4",
        poster: "/images/portfolio/cold-fuel-voice-reel-01.jpg",
      },
      {
        title: "Voiceover 2",
        group: "Voiceover & script reels",
        src: "/videos/cold-fuel-voice-reel-02.mp4",
        poster: "/images/portfolio/cold-fuel-voice-reel-02.jpg",
      },
    ],
    orientation: "reel",
    deliverables: [
      "Menu and new-dish films",
      "Model-led reels",
      "Voiceover and script-led cuts",
      "Vertical masters for Instagram",
    ],
  },
  {
    slug: "bam-bam-chana-social-reels",
    title: "Bam Bam Chana — social reels",
    client: "Bam Bam Chana",
    category: "product",
    summary:
      "Ten reels for a roasted-chana snack brand, mixing concept films, UGC-style pieces and voiceover cuts.",
    about: [
      "A snack brand needs reach more than polish, so the set deliberately mixes registers: clean concept films sit next to rougher UGC-style pieces.",
      "Ten reels came out of the run, enough to test which register performs before committing the next budget.",
    ],
    image: "/images/portfolio/bam-bam-chana-reel-08.jpg",
    imageAlt: "Bam Bam Chana — social reels — frame from the delivered films",
    video: "/videos/bam-bam-chana-reel-01-preview.mp4",
    clips: [
      {
        title: "Reel 01",
        src: "/videos/bam-bam-chana-reel-01.mp4",
        poster: "/images/portfolio/bam-bam-chana-reel-01.jpg",
      },
      {
        title: "Reel 02",
        src: "/videos/bam-bam-chana-reel-02.mp4",
        poster: "/images/portfolio/bam-bam-chana-reel-02.jpg",
      },
      {
        title: "Reel 03 — concept",
        src: "/videos/bam-bam-chana-reel-03.mp4",
        poster: "/images/portfolio/bam-bam-chana-reel-03.jpg",
      },
      {
        title: "Reel 04 — concept",
        src: "/videos/bam-bam-chana-reel-04.mp4",
        poster: "/images/portfolio/bam-bam-chana-reel-04.jpg",
      },
      {
        title: "Reel 05 — UGC style",
        src: "/videos/bam-bam-chana-reel-05.mp4",
        poster: "/images/portfolio/bam-bam-chana-reel-05.jpg",
      },
      {
        title: "Reel 06 — concept with voiceover",
        src: "/videos/bam-bam-chana-reel-06.mp4",
        poster: "/images/portfolio/bam-bam-chana-reel-06.jpg",
      },
      {
        title: "Reel 07",
        src: "/videos/bam-bam-chana-reel-07.mp4",
        poster: "/images/portfolio/bam-bam-chana-reel-07.jpg",
      },
      {
        title: "Reel 08",
        src: "/videos/bam-bam-chana-reel-08.mp4",
        poster: "/images/portfolio/bam-bam-chana-reel-08.jpg",
      },
      {
        title: "Reel 09",
        src: "/videos/bam-bam-chana-reel-09.mp4",
        poster: "/images/portfolio/bam-bam-chana-reel-09.jpg",
      },
      {
        title: "Reel 10",
        src: "/videos/bam-bam-chana-reel-10.mp4",
        poster: "/images/portfolio/bam-bam-chana-reel-10.jpg",
      },
    ],
    orientation: "reel",
    deliverables: [
      "10 social reels",
      "Concept and UGC-style formats",
      "Voiceover cuts",
      "Vertical masters for Instagram",
    ],
  },
  {
    slug: "sheetal-handloom-films",
    title: "Sheetal Handloom — product film",
    client: "Sheetal Handloom",
    category: "product",
    summary:
      "A handloom film built around fabric: drape, weave and colour shown moving, the way a customer would handle it in a shop.",
    about: [
      "Handloom textiles sell on touch, and touch does not survive a flat photograph. The film is shot to show how the cloth falls and catches light.",
    ],
    image: "/images/portfolio/sheetal-handloom-01.jpg",
    imageAlt: "Sheetal Handloom — product film — frame from the delivered film",
    video: "/videos/sheetal-handloom-01-preview.mp4",
    clips: [
      {
        title: "Handloom film 01",
        src: "/videos/sheetal-handloom-01.mp4",
        poster: "/images/portfolio/sheetal-handloom-01.jpg",
      },
    ],
    orientation: "reel",
    deliverables: ["Fabric and drape coverage", "Vertical master for social"],
  },
];

/** Every delivered film, flattened — one card per video on the portfolio page. */
export type PortfolioFilm = PortfolioClip & {
  projectSlug: string;
  projectTitle: string;
  category: PortfolioCategory;
};

export const allFilms: PortfolioFilm[] = portfolio.flatMap((p) =>
  (p.clips ?? []).map((c) => ({
    ...c,
    projectSlug: p.slug,
    projectTitle: p.title,
    category: p.category,
  })),
);

export const portfolioBySlug = (slug: string) => portfolio.find((p) => p.slug === slug);

export const portfolioByCategory = (category: PortfolioCategory | "all") =>
  category === "all" ? portfolio : portfolio.filter((p) => p.category === category);

export const categoryLabel = (id: PortfolioCategory) =>
  categories.find((c) => c.id === id)?.label ?? id;

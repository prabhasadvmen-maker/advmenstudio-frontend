# ADVMEN STUDIO — website

A premium, animated, fully responsive marketing site for ADVMEN STUDIO, a
full-service photography, videography and creative production house.

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**,
**Three.js / React Three Fiber / Drei**, **GSAP + ScrollTrigger**,
**Motion (Framer Motion)**, **Lenis** and **lucide-react**.

---

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
npm run lint
```

## Deploying to Vercel

This folder is the git repository root, so there is nothing to configure about
where the app lives.

1. Push the repository to GitHub (or GitLab / Bitbucket).
2. Import it in Vercel. Leave **Root Directory** at its default `./`.
   *(Only if you later move the git repository up to the parent folder does
   Root Directory need to be set to `frontend`.)*
3. Framework preset: Next.js — detected automatically. Build command, install
   command and output directory are all defaults. **No environment variables
   are required**; the site is frontend-only.
4. After the first deploy, set the real domain in `lib/site.ts` → `SITE_URL`
   so canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt` point at
   the live site. Then add the domain under the project's Domains tab.

`vercel.json` pins the framework and adds response headers:

- **Security headers on every route** — `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin`,
  `X-Frame-Options: SAMEORIGIN`, a `Permissions-Policy` that denies camera,
  microphone, geolocation, payment and USB, and HSTS for two years.
- **Caching for `/images/*` and `/brand/*`** — `max-age=0, must-revalidate`
  for browsers, `s-maxage=31536000` for Vercel's CDN. The CDN keeps the files
  for a long time and is purged on every deploy, while browsers always
  revalidate. That means replacing a photo at the same path shows up
  immediately after a deploy rather than being stuck in someone's cache.

These headers only take effect on Vercel — `next dev` and `next start` ignore
`vercel.json`.

---

## Things the studio must do before going live

| # | What | Where |
| - | ---- | ----- |
| 1 | **Ask the studio for a vector logo.** The site uses the supplied `Advmen studio logo.jpeg`, with its white background keyed out and the ink flipped to white for the dark sections — see `public/brand/README.md`. It is sharp at the sizes used, but being JPEG-derived it cannot scale past ~944 px wide. An SVG master would be a drop-in improvement. | `public/brand/`, `lib/brand.ts` |
| 2 | **Confirm the email address.** It was supplied as `info@advmenatudio.com`, which looks like a typo for `advmenstudio`. One line to change. | `lib/site.ts` → `contact.email` / `contact.emailHref` |
| 3 | **Replace the demo portfolio.** Every project is professionally presented but marked **Demo**. Swap in real projects, then set `USING_DEMO_PORTFOLIO = false` to drop the markers and the notices. | `data/portfolio.ts`, `lib/site.ts` |
| 4 | **Replace the placeholder photography.** All images are licence-free stock stand-ins. Overwrite the files in `public/images/**` keeping the same paths and nothing else needs to change. | `public/images/` |
| 5 | **Add real testimonials.** The testimonials array is intentionally empty — no fake names, quotes or ratings were written. Add approved quotes and the homepage section switches from its "verified feedback only" state to a full carousel automatically. | `data/testimonials.ts` |
| 6 | **Set the live domain.** | `lib/site.ts` → `SITE_URL` |

Nothing on the site publishes client counts, years of experience, project
statistics, awards or equipment specifications, because none were supplied.
Studio capabilities are described by category only.

---

## Project structure

```
app/
  layout.tsx            root layout: fonts, metadata, nav, footer, providers
  template.tsx          per-navigation page transition
  page.tsx              homepage (12 sections)
  about/                about the studio
  services/             services index + /services/[slug] detail pages
  portfolio/            filterable portfolio + /portfolio/[slug] case studies
  studio-setup/         production capabilities & behind the scenes
  contact/              booking form + direct contact
  not-found.tsx         404
  sitemap.ts robots.ts  SEO files
  globals.css           design system (tokens, utilities, keyframes)

components/
  layout/     Navbar, Footer, Preloader, SmoothScroll, CopyrightYear
  home/       Hero, ServicesShowcase, StudioSetupSection, AboutIntro,
              PortfolioPreview, Process, WhyAdvmen, Testimonials, FinalCta
  three/      CameraScene (R3F stage), CinemaCamera (procedural model),
              SceneFallback, SceneBoundary
  portfolio/  PortfolioGrid, PortfolioCard, Lightbox
  contact/    InquiryForm
  shared/     PageHero, CtaBand, ScrollReveals, StructuredData
  ui/         Button, Logo, SectionHeading, SplitHeading, Marquee, Magnetic,
              Accordion, ArrowLink, Tag, icons

data/     services, portfolio, studio, process, testimonials, faqs
lib/      site (contact + nav), brand (logo wiring), whatsapp, gsap, hooks,
          webgl, utils
public/   brand/, images/
```

### Content lives in `data/`, identity lives in `lib/site.ts`

Phone numbers, email, Instagram, navigation and the WhatsApp number are defined
once in `lib/site.ts` and consumed everywhere. Services, portfolio projects,
capabilities, process steps and FAQs are plain typed arrays in `data/` — editing
them updates every page, the sitemap, the structured data and the enquiry
form's service list.

---

## How the key pieces work

**3D hero.** `components/three/CinemaCamera.tsx` builds a cinema camera rig
procedurally from Three.js primitives — body, lens stack with hood, top handle,
shotgun mic, flip-out monitor, side handle, 15 mm rails, baseplate, follow
focus and an orange record tally. No external model or HDR file is fetched:
lighting comes from in-scene `Lightformer`s, so the hero works offline and adds
no third-party request. The camera tracks the pointer, floats, and pushes back
as you scroll. On phones it drops to a lower DPR, no shadows and a smaller rig;
with reduced-motion it renders a still frame; without WebGL (or if the context
fails) `SceneFallback` shows a photograph instead.

**Logo.** Everything that draws the mark — header, mobile menu, footer,
preloader — goes through `components/ui/Logo.tsx`, which reads its paths from
`lib/brand.ts`. Swapping the logo is a one-file change.

**Scroll reveals.** One `IntersectionObserver` in `components/shared/ScrollReveals.tsx`
drives every element marked `className="rv"` (or `clip-reveal`) with `data-rv`,
so sections stay Server Components. Two deliberate choices: it does *not* depend
on an animation frame loop, because throttled frames must never leave content
invisible; and it plays the reveal with the Web Animations API rather than
toggling a class, because writing to React-owned markup before the page segment
hydrates causes a hydration mismatch.

**GSAP** handles the hero headline split-reveal and the scroll-scrubbed
production timeline. **Motion** handles component transitions, the mobile menu,
portfolio filtering and the lightbox. **Lenis** provides smooth scrolling, wired
to the GSAP ticker so the two never fight; it is disabled entirely for
reduced-motion visitors.

**Booking.** The enquiry form is frontend-only — *nothing is stored on this
website and there is no database*. On submit it validates, formats the brief
and hands it to WhatsApp (`https://wa.me/919289377758`) with the message
pre-written, then shows a success panel with a preview and a manual link in
case the pop-up was blocked.

**Accessibility & motion.** Skip link, semantic landmarks, labelled form fields
with `aria-invalid`/`aria-describedby`, keyboard-operable lightbox
(Esc / ← / →), visible focus rings, and a global `prefers-reduced-motion`
fallback that disables the preloader, smooth scroll, parallax and reveals.

**SEO.** Per-page metadata and canonicals, Open Graph and Twitter cards,
`ProfessionalService` + `WebSite` JSON-LD, generated `sitemap.xml` and
`robots.txt`, semantic headings and alt text on every image. All routes are
statically prerendered.

---

## Replacing images

Every image is referenced by a stable path. Drop a replacement at the same path
and it is picked up — no code change:

```
public/images/hero/        hero still (3D fallback)
public/images/services/    one per service card
public/images/studio/      capabilities + behind the scenes
public/images/about/       about-page composition
public/images/portfolio/   project covers and galleries
public/images/process/     production timeline
public/images/cta/         final CTA backdrop
```

To add a hover video preview to a portfolio card, drop an `.mp4` into
`public/videos/` and set `video: "/videos/your-clip.mp4"` on that project in
`data/portfolio.ts` — the grid plays it on hover automatically and falls back
to the still elsewhere.

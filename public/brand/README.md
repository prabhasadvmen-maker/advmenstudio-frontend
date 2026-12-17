# Brand assets

## Source of truth

`public/Advmen studio logo.jpeg` — the original ADVMEN STUDIO logo supplied by
the studio. 1254 × 1254, artwork on a solid white background.

Nothing in this folder redraws, restyles or reinterprets that mark. The files
below are the same artwork, mechanically processed so it can sit on the site's
backgrounds.

## Generated files

| File | What it is | Used by |
| ---- | ---------- | ------- |
| `advmen-logo.png` | Wordmark cropped to the artwork bounds, white background keyed out to transparency. 944 × 257 (aspect 3.394). | Header, mobile menu, preloader |
| `advmen-logo-light.png` | The same wordmark with the black ink recoloured white. The brand orange is untouched. | Footer and any dark section |
| `advmen-icon.png` | The leading "A" with its orange play triangle, letterboxed onto a transparent square. | Compact badges |
| `../../app/icon.png` | 512 × 512 favicon — the "A" on a white rounded tile. | Browser tab, PWA |
| `../../app/apple-icon.png` | 180 × 180 version of the same. | iOS home screen |

`app/icon.png` and `app/apple-icon.png` use Next.js's file convention, so the
`<link rel="icon">` tags are generated automatically — there is no `icons`
block in `app/layout.tsx` to keep in sync.

## How they were made

From the source JPEG, in three mechanical steps:

1. **Crop** to the bounding box of everything that is not near-white.
2. **Key out the white background.** For each pixel, `alpha = 255 − min(r,g,b)`
   and the colour is un-multiplied from white, so anti-aliased edges keep
   partial transparency instead of a halo.
3. **Light variant only:** every pixel that is not bright, saturated orange is
   forced to white at its existing alpha. That flips the ink without touching
   the brand colour, and it also removes the JPEG ringing around the letters.

## Replacing the logo

If the studio supplies a better master (ideally an SVG or a transparent PNG):

1. Drop the file in this folder.
2. Point `LOGO_SRC`, `LOGO_SRC_LIGHT`, `LOGO_ASPECT` and `MARK_SRC` in
   `lib/brand.ts` at it. Header, mobile menu, footer and preloader all read
   from there, so that one file is the only change needed.
3. Replace `app/icon.png` and `app/apple-icon.png` with square versions.

A vector master would be worth asking for: the current files are derived from a
JPEG, so they carry its compression and cannot be scaled past 944 px wide
without softening.

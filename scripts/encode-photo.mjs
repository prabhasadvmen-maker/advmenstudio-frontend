#!/usr/bin/env node
/**
 * Resize a delivered still for the web.
 *
 *   node scripts/encode-photo.mjs <input.jpg> <slug> [--max 1800] [--q 76]
 *
 * Writes public/images/portfolio/<slug>.jpg.
 *
 * Camera JPEGs come off a shoot at 15-25 MB and 6000px wide. next/image will
 * resize them on request, but the original still has to live in the repo and
 * be uploaded on every deploy, so it is worth doing once here instead.
 */
import sharp from "sharp";
import { mkdirSync, statSync } from "node:fs";
import { basename } from "node:path";

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : Number(args[i + 1]);
};
const positional = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"));
const [input, slugArg] = positional;

if (!input) {
  console.error("usage: node scripts/encode-photo.mjs <input.jpg> <slug> [--max 1800] [--q 76]");
  process.exit(1);
}
const slug = slugArg ?? basename(input).replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");

const max = flag("max", 1800);
const quality = flag("q", 76);
const out = `public/images/portfolio/${slug}.jpg`;

mkdirSync("public/images/portfolio", { recursive: true });

const meta = await sharp(input).metadata();
await sharp(input)
  .rotate() // honour EXIF orientation before resizing
  .resize({ width: max, height: max, fit: "inside", withoutEnlargement: true })
  .jpeg({ quality, mozjpeg: true, progressive: true })
  .toFile(out);

const mb = (p) => (statSync(p).size / 1024 / 1024).toFixed(2);
const after = await sharp(out).metadata();
console.log(
  `${basename(input)}  ${meta.width}x${meta.height} ${mb(input)} MB  ->  ${slug}.jpg  ${after.width}x${after.height} ${mb(out)} MB`,
);

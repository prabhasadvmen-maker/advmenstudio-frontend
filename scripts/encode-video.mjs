#!/usr/bin/env node
/**
 * Turn a master export into the three web assets the site needs.
 *
 *   node scripts/encode-video.mjs <input> <slug> [--start 3] [--len 8]
 *   node scripts/encode-video.mjs <input> <slug> --poster 12 --poster-only
 *
 * Writes:
 *   public/videos/<slug>-preview.mp4   muted loop for grid hover (~0.5 MB)
 *   public/videos/<slug>.mp4           watchable version with audio
 *   public/images/portfolio/<slug>.jpg poster frame
 *
 * Masters out of an NLE are often 20 Mbps and 50-250 MB; none of that belongs
 * in a git repo or on a phone's data plan. Requires ffmpeg on PATH.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import { basename } from "node:path";

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : Number(args[i + 1]);
};
const has = (name) => args.includes(`--${name}`);
const positional = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"));
const [input, slugArg] = positional;

if (!input) {
  console.error("usage: node scripts/encode-video.mjs <input.mp4> <slug> [--start 3] [--len 8]");
  process.exit(1);
}
const slug = slugArg ?? basename(input).replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");

const run = (bin, a) => execFileSync(bin, a, { stdio: ["ignore", "pipe", "pipe"] }).toString();

const probe = JSON.parse(
  run("ffprobe", [
    "-v", "error", "-select_streams", "v:0",
    "-show_entries", "stream=width,height", "-show_entries", "format=duration",
    "-of", "json", input,
  ]),
);
const { width, height } = probe.streams[0];
const duration = Number(probe.format.duration);
const vertical = height > width;

// Vertical clips are height-constrained, landscape ones width-constrained.
const fit = (long) => (vertical ? `scale=-2:${long}` : `scale=${long}:-2`);

const len = flag("len", 8);
// Default to a little way in: the first second is usually a logo or a fade.
const start = flag("start", Math.min(Math.max(duration * 0.15, 1), Math.max(duration - len, 0)));

mkdirSync("public/videos", { recursive: true });
mkdirSync("public/images/portfolio", { recursive: true });

const preview = `public/videos/${slug}-preview.mp4`;
const full = `public/videos/${slug}.mp4`;
const poster = `public/images/portfolio/${slug}.jpg`;

console.log(`${basename(input)}  ${width}x${height}  ${duration.toFixed(1)}s  -> ${slug}`);

const posterOnly = has("poster-only");

// 1. Hover preview: short, muted, small.
if (!posterOnly) run("ffmpeg", [
  "-y", "-ss", String(start), "-t", String(len), "-i", input,
  "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "32",
  "-pix_fmt", "yuv420p", "-vf", fit(960), "-movflags", "+faststart", preview,
]);

// 2. Watchable version: full length, with audio.
if (!posterOnly) run("ffmpeg", [
  "-y", "-i", input,
  "-c:v", "libx264", "-preset", "slow", "-crf", "28",
  "-pix_fmt", "yuv420p", "-vf", fit(1280),
  "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", full,
]);

// 3. Poster frame. ffmpeg's `thumbnail` filter scores a window of frames and
// keeps the least average-looking one, which beats a fixed timestamp — that
// tends to land on a fade, a title card or the back of someone's head.
// Override the window with --poster <seconds> when it still picks badly.
const posterAt = flag("poster", Math.min(duration * 0.25, Math.max(duration - 4, 0)));
run("ffmpeg", [
  "-y", "-ss", String(posterAt), "-i", input,
  "-vf", `thumbnail=n=120,${fit(1280)}`,
  "-frames:v", "1", "-q:v", "4", poster,
]);

const mb = (p) => (statSync(p).size / 1024 / 1024).toFixed(2);
console.log(
  posterOnly
    ? `  poster ${mb(poster)} MB (re-picked at ${posterAt.toFixed(1)}s)`
    : `  preview ${mb(preview)} MB   full ${mb(full)} MB   poster ${mb(poster)} MB`,
);

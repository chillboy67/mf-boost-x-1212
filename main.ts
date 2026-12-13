import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));
// Guard against a malformed POSTS.json: anything that isn't an array counts as no posts.
const posts = Array.isArray(data.posts) ? data.posts : [];

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, "posts.counts.json"),
  JSON.stringify({ count: posts.length, posts }, null, 2) + "\n",
  "utf8",
);

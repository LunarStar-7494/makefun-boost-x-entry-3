import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
const data = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}
const seen = new Set<string>();
for (const url of data.posts) {
  if (!/^https:\/\/x\.com\/wqg08kf\/status\/\d+$/.test(url)) {
    throw new Error(`Bad post URL: ${url}`);
  }
  if (seen.has(url)) throw new Error(`Duplicate post URL: ${url}`);
  seen.add(url);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "posts.json"), JSON.stringify(data, null, 2) + "\n");
console.log(`Validated ${data.posts.length} posts`);
for (const url of data.posts) {
  console.log(url.split("/").pop());
}

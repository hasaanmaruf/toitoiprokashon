// Downloads binary assets (book covers, logo, og image) that are not stored
// in the Git repository. They are fetched from the live Netlify site at
// build time when missing, so a fresh clone can build on Vercel.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const base = process.env.ASSET_BASE_URL || "https://toitoiprokashon.netlify.app";

const booksTs = readFileSync(join(root, "lib", "books.ts"), "utf8");
const covers = [...booksTs.matchAll(/"(\/covers\/[^"]+)"/g)].map((m) => m[1]);
const assets = [...new Set([...covers, "/logo.webp", "/og.jpg"])];

let downloaded = 0;
for (const asset of assets) {
  const dest = join(root, "public", asset);
  if (existsSync(dest)) continue;
  const res = await fetch(base + asset);
  if (!res.ok) throw new Error(`Failed to fetch ${asset}: ${res.status}`);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  downloaded++;
}
console.log(`fetch-assets: ${assets.length} assets, ${downloaded} downloaded`);

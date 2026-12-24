// Finishes a static export: English pages move from /en to the root, every
// address also works with a trailing slash, and photos are resized.
import { cp, copyFile, mkdir, readdir, rename, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = "out";
const WIDTHS = [128, 256, 384, 640, 828, 1080, 1440, 1920, 2400];

await rename(`${OUT}/en.html`, `${OUT}/index.html`);
await rename(`${OUT}/en.txt`, `${OUT}/index.txt`);
await cp(`${OUT}/en`, OUT, { recursive: true });
await rm(`${OUT}/en`, { recursive: true });

// On Windows, Next.js writes navigation data as "__next.x/y.txt" folders, while
// browsers ask for "__next.x.y.txt". Flatten them so both systems match.
for (const entry of await readdir(OUT, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".txt")) continue;
  const parts = path.relative(OUT, path.join(entry.parentPath, entry.name)).split(path.sep);
  const start = parts.findIndex((part) => part.startsWith("__next."));
  if (start === -1 || start === parts.length - 1) continue;
  await rename(path.join(OUT, ...parts), path.join(OUT, ...parts.slice(0, start), parts.slice(start).join(".")));
}

for (const folder of [OUT, `${OUT}/pt`]) {
  for (const file of await readdir(folder)) {
    const name = path.basename(file, ".html");
    if (!file.endsWith(".html") || ["index", "404", "_not-found"].includes(name)) continue;
    await mkdir(`${folder}/${name}`, { recursive: true });
    await copyFile(`${folder}/${file}`, `${folder}/${name}/index.html`);
  }
}

// Pages use the resized photos below; only the sharing image is linked directly.
for (const file of await readdir(`${OUT}/images`)) {
  if (file !== "og.jpg") await rm(`${OUT}/images/${file}`);
}

const media = `${OUT}/_next/static/media`;
const photos = (await readdir(media)).filter((f) => f.endsWith(".jpg"));
const queue = [...photos];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let file = queue.pop(); file; file = queue.pop()) {
      const input = path.join(media, file);
      const target = (width) => input.replace(/\.jpg$/, `-${width}.webp`);
      const { width: original = 0 } = await sharp(input).metadata();
      let largest;
      for (const width of WIDTHS) {
        // Photos are never enlarged: sizes above the original share one version.
        if (largest) await copyFile(largest, target(width));
        else await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: 75 }).toFile(target(width));
        if (width >= original) largest ??= target(width);
      }
    }
  }),
);
console.log(`Static site ready in "${OUT}": ${photos.length} photos resized.`);

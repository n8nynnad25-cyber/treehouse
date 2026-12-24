/** Points to the resized photos made by scripts/finish-static.mjs. */
export default function staticImageLoader({ src, width }: { src: string; width: number }): string {
  return src.replace(/\.jpg$/, `-${width}.webp`);
}

/**
 * Read intrinsic dimensions of images in public/ at build time so every
 * <img> gets width/height attributes, which stops photographs shifting the
 * layout as they load.
 */
import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

const cache = new Map<string, { width: number; height: number } | null>();

export function localImageSize(src: string) {
  if (!src.startsWith("/")) return null; // remote images: dimensions unknown
  if (cache.has(src)) return cache.get(src)!;
  let result: { width: number; height: number } | null = null;
  try {
    const file = path.join(process.cwd(), "public", decodeURI(src.split(/[?#]/)[0]));
    const { width, height } = imageSize(fs.readFileSync(file));
    if (width && height) result = { width, height };
  } catch {
    console.warn(`[images] could not read dimensions of ${src}`);
  }
  cache.set(src, result);
  return result;
}

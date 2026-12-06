import fs from "node:fs";
import path from "node:path";
import { images } from "@config/images";
import type { ResolvedImage } from "@/types";

const EXTS = ["webp", "avif", "png", "jpg", "jpeg"];
const cache = new Map<string, ResolvedImage>();

/**
 * Resolves an image key from config/images.ts to a real file.
 * If public/images/<same-base-name>.(webp|avif|png|jpg) exists, it is used automatically.
 * If the config entry has no `placeholder: true`, its `src` is used as-is.
 */
export function getImage(key: string): ResolvedImage {
  const hit = cache.get(key);
  if (hit) return hit;
  const a = images[key];
  if (!a) throw new Error(`Unknown image key: ${key}`);
  let src = a.src;
  let ready = !a.placeholder;
  if (a.placeholder) {
    const base = path.basename(a.src).replace(/\.[^.]+$/, "");
    for (const ext of EXTS) {
      if (fs.existsSync(path.join(process.cwd(), "public", "images", `${base}.${ext}`))) {
        src = `/images/${base}.${ext}`;
        ready = true;
        break;
      }
    }
  }
  const out: ResolvedImage = { src, alt: a.alt, ready };
  cache.set(key, out);
  return out;
}

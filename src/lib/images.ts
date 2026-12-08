import fs from "node:fs";
import path from "node:path";
import sizeOf from "image-size";
import type { Img } from "@/types/content";
import { u } from "./url";

/** Formatos aceptados: cualquier imagen común. */
const EXT = /\.(png|jpe?g|webp|avif|gif|svg)$/i;
const PUBLIC = path.join(process.cwd(), "public");

export type RImg = { src: string; file: string; alt: string; caption?: string; w?: number; h?: number; portrait: boolean };

const dimsCache = new Map<string, { w?: number; h?: number }>();
function dims(abs: string) {
  if (dimsCache.has(abs)) return dimsCache.get(abs)!;
  let d: { w?: number; h?: number } = {};
  try {
    const r = sizeOf(abs);
    d = { w: r.width, h: r.height };
  } catch { /* sin dimensiones: el layout sigue funcionando */ }
  dimsCache.set(abs, d);
  return d;
}

export function listImages(dir: string): string[] {
  try {
    return fs.readdirSync(path.join(PUBLIC, dir)).filter((f) => EXT.test(f)).sort();
  } catch {
    return [];
  }
}

function toR(dir: string, file: string, alt: string, caption?: string): RImg {
  const { w, h } = dims(path.join(PUBLIC, dir, file));
  return { src: u(`${dir}/${file}`), file: `${dir}/${file}`, alt, caption, w, h, portrait: !!(w && h && h > w * 1.15) };
}

/** `src` sin extensión (o con ella). Busca el archivo ignorando mayúsculas y extensión. */
export function resolveImg(img?: Img): RImg | undefined {
  if (!img?.src) return undefined;
  const dir = path.posix.dirname(img.src);
  const base = path.posix.basename(img.src).replace(EXT, "").toLowerCase();
  const file = listImages(dir).find((f) => f.replace(EXT, "").toLowerCase() === base);
  return file ? toR(dir, file, img.alt, img.caption) : undefined;
}

export const resolveImgs = (imgs?: Img[]) => (imgs ?? []).map(resolveImg).filter((i): i is RImg => Boolean(i));

const humanize = (f: string) => f.replace(EXT, "").replace(/[-_]+/g, " ").replace(/^./, (c) => c.toUpperCase());

/** Imágenes de la carpeta del proyecto que ningún bloque usa: van a la galería automática. */
export function leftoverImages(dir: string, used: Set<string>): RImg[] {
  return listImages(dir)
    .filter((f) => !used.has(`${dir}/${f}`))
    .map((f) => toR(dir, f, humanize(f), humanize(f)));
}

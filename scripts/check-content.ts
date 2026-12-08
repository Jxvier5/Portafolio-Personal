// npm run check → slugs únicos + qué imágenes se encontraron / faltan por proyecto.
import fs from "node:fs";
import path from "node:path";
import { projects } from "../src/content/projects";

const EXT = /\.(png|jpe?g|webp|avif|gif|svg)$/i;
const slugs = projects.map((p) => p.slug);
let bad = 0;
slugs.forEach((s, i) => { if (slugs.indexOf(s) !== i) { console.error(`✗ slug repetido: ${s}`); bad++; } });

for (const p of projects) {
  const dir = path.join("public", "projects", p.slug);
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => EXT.test(f)) : [];
  const names = new Set(files.map((f) => f.replace(EXT, "").toLowerCase()));
  const refs = [...(p.showcase ?? []), ...(p.heroVisual?.imagenes ?? []), ...p.bloques.flatMap((b) => b.imagenes ?? [])];
  const wanted = [...new Set(refs.map((r) => path.posix.basename(r.src).replace(EXT, "").toLowerCase()))];
  const missing = wanted.filter((w) => !names.has(w));
  const extra = files.filter((f) => !wanted.includes(f.replace(EXT, "").toLowerCase()));
  console.log(`${p.slug}: ${files.length} imágenes en la carpeta`);
  missing.forEach((m) => console.log(`   · falta "${m}" (se omite)`));
  extra.forEach((f) => console.log(`   · "${f}" no está referenciada: saldrá en la galería automática`));
}
if (bad) process.exit(1);
console.log("✓ contenido válido");

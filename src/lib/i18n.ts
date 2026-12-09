import type { Tx } from "@/types/content";

/** `t` = diccionario de interfaz (botones, títulos, etiquetas). Se edita en src/content/i18n/ui.ts. */
export { ui as t } from "@/content/i18n/ui";

/** Texto en español (el que va en el HTML por defecto). */
export const esOf = (v: Tx): string => (typeof v === "string" ? v : v.es);

/** Atributos data-* para que el script pueda cambiar un texto de atributo (alt, aria-label, content). */
export const dataOf = (v: Tx): Record<string, string> =>
  typeof v === "string" ? {} : { "data-es": v.es, "data-en": v.en };

/** Atributo traducible: { alt: "…", "data-i18n-attr": "alt", "data-es": "…", "data-en": "…" }. */
export const attr = (name: string, v: Tx): Record<string, string> => ({
  [name]: esOf(v),
  ...(typeof v === "string" ? {} : { "data-i18n-attr": name, ...dataOf(v) }),
});

/** Aplica una transformación a ambos idiomas (p. ej. añadir un sufijo al título). */
export const mapTx = (v: Tx, fn: (s: string) => string): Tx =>
  typeof v === "string" ? fn(v) : { es: fn(v.es), en: fn(v.en) };
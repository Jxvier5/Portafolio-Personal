/** Preferencias del visitante (tema e idioma). Un solo lugar para claves, valores por defecto y color del navegador. */
export const PREFS = {
  storage: { theme: "theme", lang: "lang" },
  defaults: { theme: "light", lang: "es" },
  themes: ["light", "dark"],
  langs: ["es", "en"],
  /** Color de la barra del navegador (meta theme-color) por tema. Mantener igual a --canvas de tokens.css. */
  themeColor: { light: "#f7f3ec", dark: "#0d0c12" },
} as const;

export type Theme = (typeof PREFS.themes)[number];
export type Lang = (typeof PREFS.langs)[number];
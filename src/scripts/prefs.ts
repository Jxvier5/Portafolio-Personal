import { PREFS, type Lang, type Theme } from "@/lib/prefs";

const root = document.documentElement;

const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* sin almacenamiento: el cambio sigue valiendo mientras la página esté abierta */
  }
};

function applyTheme(theme: Theme) {
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", PREFS.themeColor[theme]);
  document.querySelectorAll("[data-theme-toggle]").forEach((b) => b.setAttribute("aria-checked", String(theme === "dark")));
}

function applyLang(lang: Lang) {
  root.dataset.lang = lang;
  root.lang = lang;
  document.querySelectorAll<HTMLElement>("[data-i18n-attr]").forEach((el) => {
    const text = el.dataset[lang];
    if (text) el.setAttribute(el.dataset.i18nAttr!, text);
  });
  const title = document.querySelector<HTMLElement>("title");
  if (title?.dataset[lang]) document.title = title.dataset[lang]!;
}

// Estado inicial
applyTheme(root.dataset.theme as Theme);
applyLang(root.dataset.lang as Lang);

// Restaurar la página tal como quedó (bfcache)
const read = <T extends string>(key: string, allowed: readonly T[]) => {
  try {
    const value = localStorage.getItem(key);
    return allowed.find((option) => option === value);
  } catch {
    return undefined;
  }
};

window.addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  applyTheme(read(PREFS.storage.theme, PREFS.themes) ?? (root.dataset.theme as Theme));
  applyLang(read(PREFS.storage.lang, PREFS.langs) ?? (root.dataset.lang as Lang));
});

document.querySelectorAll("[data-theme-toggle]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const next: Theme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    save(PREFS.storage.theme, next);
  }),
);

document.querySelectorAll("[data-lang-toggle]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const next = PREFS.langs.find((l) => l !== root.dataset.lang) as Lang;
    applyLang(next);
    save(PREFS.storage.lang, next);
  }),
);
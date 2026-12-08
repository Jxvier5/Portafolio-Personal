/** Respeta el `base` de astro.config (vacío en local). */
export const u = (p = "") => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${p.replace(/^\/+/, "")}`;
};

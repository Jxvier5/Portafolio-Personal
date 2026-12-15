const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const dock = document.querySelector<HTMLElement>("[data-dock]");

if (toggle && dock) {
  const setOpen = (open: boolean) => {
    dock.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  dock.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
  matchMedia("(min-width: 761px)").addEventListener("change", (e) => e.matches && setOpen(false));

  // Enlace activo: marca la sección que cruza la franja central de la pantalla.
  const links = Array.from(dock.querySelectorAll<HTMLAnchorElement>("a[data-section]"));
  const sections = links.map((a) => document.getElementById(a.dataset.section!)).filter((s): s is HTMLElement => !!s);
  const mark = (id: string) =>
    links.forEach((a) => (a.dataset.section === id ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current")));

  if (sections.length) {
    mark(sections[0].id);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && mark(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach((s) => io.observe(s));
    // Al llegar al final de la página, la última sección queda activa.
    addEventListener("scroll", () => {
      if (innerHeight + scrollY >= document.body.scrollHeight - 2) mark(sections[sections.length - 1].id);
    }, { passive: true });
  }
}
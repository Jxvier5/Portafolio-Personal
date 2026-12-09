import { t } from "@/lib/i18n";
import type { NavAction } from "@/types/content";

/** Orden = orden en pantalla. El id debe coincidir con el id de la sección. */
export const navLinks = [
  { id: "sobre-mi", label: t.nav.about },
  { id: "proyectos", label: t.nav.projects },
  { id: "habilidades", label: t.nav.skills },
  { id: "trayectoria", label: t.nav.timeline },
  { id: "contacto", label: t.nav.contact },
];

/** Controles del extremo derecho del Navbar, en este orden. */
export const navActions: NavAction[] = [{ id: "lang" }, { id: "theme" }];
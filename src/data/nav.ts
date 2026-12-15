import { t } from "@/lib/i18n";
import type { NavAction, NavLink } from "@/types/content";

/** Orden = orden en pantalla. El id debe coincidir con el id de la sección. `icon` se usa en el dock móvil. */
export const navLinks: NavLink[] = [
  {
    id: "sobre-mi",
    label: t.nav.about,
    icon: '<circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />',
  },
  {
    id: "proyectos",
    label: t.nav.projects,
    icon: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M10 11l-2 2 2 2M14 11l2 2-2 2" />',
  },
  {
    id: "habilidades",
    label: t.nav.skills,
    icon: '<path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.3l-4.8 2.6.9-5.4-3.9-3.8 5.4-.8z" />',
  },
  {
    id: "trayectoria",
    label: t.nav.timeline,
    icon: '<circle cx="6" cy="6" r="2" /><circle cx="18" cy="18" r="2" /><path d="M8 6h6a3 3 0 0 1 0 6h-4a3 3 0 0 0 0 6h6" />',
  },
  {
    id: "contacto",
    label: t.nav.contact,
    icon: '<rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" />',
  },
];

/** Controles del extremo derecho del Navbar, en este orden. `menu` solo se muestra en móvil. */
export const navActions: NavAction[] = [{ id: "lang" }, { id: "theme" }, { id: "menu" }];
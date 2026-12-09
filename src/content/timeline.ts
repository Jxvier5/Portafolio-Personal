import type { Checkpoint } from "@/types/content";

/** Orden descendente (más reciente primero). `actual: true` destaca el checkpoint. */
export const timeline: Checkpoint[] = [
  {
    fecha: { es: "Disponible · 2027", en: "Available · 2027" },
    titulo: { es: "Pasantías y proyectos", en: "Internships and projects" },
    descripcion: { es: "Para aportar y ganar experiencia.", en: "To contribute and gain experience." },
    actual: true,
  },
  {
    fecha: { es: "Ene 2023 — Dic 2026", en: "Jan 2023 — Dec 2026" },
    titulo: { es: "Licenciatura en Desarrollo y Gestión de Software", en: "B.Sc. in Software Development and Management" },
    descripcion: { es: "Universidad Tecnológica de Panamá (UTP). Último año de la carrera.", en: "Universidad Tecnológica de Panamá (UTP). Final year of the degree." },
  },
  {
    fecha: { es: "En preparación", en: "In progress" },
    titulo: "Certified Associate in Project Management (CAPM)",
    descripcion: { es: "PMI. Complementa la metodología con formación técnica.", en: "PMI. Complements methodology with technical training." },
  },
  {
    fecha: { es: "Ene 2023 — Dic 2025", en: "Jan 2023 — Dec 2025" },
    titulo: {
      es: "Técnico en Ingeniería, especialización en Desarrollo y Gestión de Software",
      en: "Engineering Technician, specialization in Software Development and Management",
    },
    descripcion: { es: "Universidad Tecnológica de Panamá (UTP).", en: "Universidad Tecnológica de Panamá (UTP)." },
  },
];
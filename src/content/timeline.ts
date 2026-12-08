import type { Checkpoint } from "@/types/content";

/** Orden descendente (más reciente primero). `actual: true` destaca el checkpoint. */
export const timeline: Checkpoint[] = [
  { fecha: "Disponible · 2027", titulo: "Pasantías y proyectos", descripcion: "Para aportar y ganar experiencia.", actual: true },
  { fecha: "Ene 2023 — Dic 2026", titulo: "Licenciatura en Desarrollo y Gestión de Software", descripcion: "Universidad Tecnológica de Panamá (UTP). Último año de la carrera." },
  { fecha: "En preparación", titulo: "Certified Associate in Project Management (CAPM)", descripcion: "PMI. Complementa la metodología con formación técnica." },
  { fecha: "Ene 2023 — Dic 2025", titulo: "Técnico en Ingeniería, especialización en Desarrollo y Gestión de Software", descripcion: "Universidad Tecnológica de Panamá (UTP)." },
];

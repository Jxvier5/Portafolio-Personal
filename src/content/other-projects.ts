import type { OtherProject } from "@/types/content";

export const otherProjects: OtherProject[] = [
  {
    nombre: "Zenit UTP",
    descripcion: {
      es: "Sistema de gestión de anteproyectos y trabajos de graduación del Campus Central de la UTP. Desarrollé la interfaz frontend sobre un esquema de estados para el seguimiento y la aprobación.",
      en: "Management system for thesis proposals and graduation projects at UTP's Central Campus. I built the frontend on a state-based scheme for tracking and approval.",
    },
    stack: ["TypeScript", "Tailwind CSS"],
  },
  {
    nombre: { es: "Portafolio Personal", en: "Personal Portfolio" },
    descripcion: { es: "Hecho con Astro, TypeScript y CSS", en: "Built with Astro, TypeScript and CSS" },
    stack: ["TypeScript", "CSS"],
    repo: "https://github.com/Jxvier5/Portafolio-Personal",
  },
];
/** Todos los textos de interfaz. Para agregar inglés: crear en.ts con la misma forma. */
export const es = {
  meta: {
    titulo: "Javier Reyes · Desarrollador de Software",
    descripcion:
      "Portafolio de Javier Reyes, desarrollador de software en Ciudad de Panamá: React, TypeScript, Python e IoT.",
  },
  nav: {
    about: "Sobre mí",
    projects: "Proyectos",
    skills: "Habilidades",
    timeline: "Trayectoria",
    contact: "Contacto",
    aria: "Navegación principal",
  },
  hero: {
    ctaProjects: "Ver proyectos",
    ctaContact: "Contactar",
    cardLabels: {
      formation: "Formación",
      certification: "Certificación",
      mode: "Modalidad",
      location: "Ubicación",
    },
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Correo",
  },
  sections: {
    about: "Sobre mí",
    projects: "Proyectos",
    otherProjects: "Otros proyectos",
    skills: "Habilidades",
    timeline: "Trayectoria",
    contact: "Contacto",
  },
  projects: {
    details: "Detalles",
    repo: "Repositorio",
    myStack: "Mi stack",
    systemStack: "Stack del sistema",
    back: "Volver a proyectos",
    others: "Ver otros proyectos",
    learned: "Lo que aprendí",
    mine: "Mi contribución",
    team: "Trabajo del equipo",
    stackNote: "Tecnologías del sistema completo; no todas fueron desarrolladas por mí.",
    notFoundTitle: "Proyecto no encontrado",
    notFoundText: "La página que buscas no existe o fue retirada.",
    notFoundCta: "Ir al inicio",
  },
  process: { title: "Cómo trabajo" },
  contact: {
    heading: "Contáctame",
    copy: "Copiar correo",
    copied: "¡Copiado!",
  },
  footer: { projects: "Proyectos", github: "GitHub", madeWith: "Hecho con" },
  timeline: { current: "Ahora" },
  gallery: { title: "Más capturas" },
} as const;

export type Dict = typeof es;

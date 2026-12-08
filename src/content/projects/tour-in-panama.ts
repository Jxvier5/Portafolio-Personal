import type { Project } from "@/types/content";

const dir = "projects/tour-in-panama";

export const tourInPanama: Project = {
  slug: "tour-in-panama",
  nombre: "Tour In Panama — App móvil de turismo",
  resumen:
    "Aplicación móvil para descubrir experiencias turísticas en Panamá, consultar actividades cercanas según la ubicación, organizar itinerarios y dejar valoraciones.",
  showcase: [
    { src: `${dir}/home`, alt: "Pantalla principal" },
    { src: `${dir}/explorar`, alt: "Explorar por categoría" },
    { src: `${dir}/provincia`, alt: "Pantalla de una provincia" },
  ],
  heroVisual: {
    imagenes: [
      { src: `${dir}/home`, alt: "Pantalla principal" },
      { src: `${dir}/explorar`, alt: "Explorar por categoría" },
      { src: `${dir}/provincia`, alt: "Pantalla de una provincia" },
    ],
  },
  repo: "https://github.com/Jxvier5/TourIn-Panama-master",
  meta: [
    { label: "Mi rol", value: "Desarrollador mobile frontend (vistas, filtros, ubicación y componentes)" },
    { label: "Tipo", value: "Aplicación móvil" },
    { label: "Origen", value: "Proyecto final · Desarrollo de Software VI (UTP)" },
  ],
  miStack: ["React Native", "Expo", "TypeScript", "Geolocalización"],
  stackCompleto: ["API REST con FastAPI", "PostgreSQL / Supabase"],
  bloques: [
    {
      titulo: "El problema",
      autoria: "equipo",
      texto: [
        "Quienes buscan actividades turísticas en Panamá suelen encontrar información dispersa, sin una herramienta móvil centralizada que permita filtrar experiencias por región o cercanía, explorar recomendaciones y organizar el recorrido desde el teléfono.",
      ],
    },
    {
      titulo: "Cómo se usa la app",
      autoria: "equipo",
      pasos: [
        { titulo: "Descubre", detalle: "Explora experiencias y lugares recomendados desde la pantalla principal." },
        { titulo: "Filtra", detalle: "Elige una región o comarca, o consulta actividades cercanas según la ubicación del dispositivo." },
        { titulo: "Organiza", detalle: "Arma itinerarios personalizados con las actividades elegidas." },
        { titulo: "Valora", detalle: "Deja valoraciones de las experiencias para ayudar a otros viajeros." },
      ],
    },
    {
      titulo: "Pantallas",
      autoria: "mio",
      texto: ["Vistas que desarrollé en React Native con Expo y TypeScript."],
      imagenes: [
        { src: `${dir}/login`, alt: "Inicio de sesión", caption: "Inicio de sesión." },
        { src: `${dir}/explorar`, alt: "Explorar por categoría", caption: "Explorar por categoría y actividades cercanas." },
        { src: `${dir}/home`, alt: "Home", caption: "Home: regiones de Panamá." },
        { src: `${dir}/home-regiones`, alt: "Home, más regiones", caption: "Home: navegación entre regiones." },
        { src: `${dir}/provincia`, alt: "Pantalla de una provincia", caption: "Pantalla al entrar a una provincia o comarca." },
      ],
    },
    {
      titulo: "Decisiones técnicas",
      autoria: "equipo",
      decisiones: [
        { titulo: "Frontend y backend separados", detalle: "La interfaz móvil consume una API REST desarrollada por otro integrante con FastAPI y PostgreSQL/Supabase." },
        { titulo: "Componentes modulares y tipados", detalle: "Componentes reutilizables en TypeScript para el encabezado y las opciones de perfil, para mantener el código limpio." },
        { titulo: "Ubicación con permisos explícitos", detalle: "Gestión de permisos de ubicación del dispositivo para acompañar la exploración basada en posición." },
        { titulo: "Exploración por región", detalle: "Filtros por región y vistas de actividades cercanas como eje de la navegación." },
      ],
    },
    {
      titulo: "Mi contribución",
      autoria: "mio",
      texto: ["Me encargué del frontend móvil. El backend y la base de datos fueron desarrollados por otro integrante del equipo."],
      puntos: [
        "Vista principal y vistas de recomendación de lugares y experiencias.",
        "Filtros por región y exploración de actividades cercanas a la ubicación del usuario.",
        "Gestión de permisos de ubicación, controles de ubicación y manejo de eventos táctiles.",
        "Componentes reutilizables tipados para el encabezado y las opciones de perfil.",
      ],
    },
  ],
  aprendizajes: [
    "Trabajar con componentes tipados y organizar pantallas orientadas al descubrimiento y filtrado de lugares.",
    "Manejar permisos de ubicación en dispositivos móviles.",
    "Coordinar el frontend con el trabajo de backend del equipo.",
  ],
};

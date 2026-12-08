import type { Project } from "@/types/content";

const dir = "projects/panalogix";

export const panalogix: Project = {
  slug: "panalogix",
  nombre: "Panalogix — Plataforma digital de gestión de fletes",
  resumen:
    "Plataforma web que digitaliza el ciclo del transporte de carga terrestre en Panamá: publicación de fletes, postulación, seguimiento por fases, validación de entrega y liberación de pagos.",
  showcase: [
    { src: `${dir}/landing`, alt: "Landing page de Panalogix" },
    { src: `${dir}/dashboard`, alt: "Panel principal de empresa" },
  ],
  heroVisual: {
    imagenes: [
      { src: `${dir}/dashboard`, alt: "Panel principal de empresa en Panalogix" },
      { src: `${dir}/landing`, alt: "Landing page de Panalogix" },
    ],
  },
  meta: [
    { label: "Mi rol", value: "Analista de software, diseño UI/UX y prototipado frontend" },
    { label: "Tipo", value: "Plataforma web · prototipo funcional avanzado (MVP técnico)" },
    { label: "Mercado", value: "Transporte de carga terrestre en Panamá" },
    { label: "Periodo", value: "Mar 2026 – Jul 2026" },
  ],
  miStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Prototipado UI/UX", "UML / Vistas 4+1"],
  stackCompleto: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "PostgreSQL + PostGIS", "Drizzle ORM", "Stripe", "Mapbox", "Ably"],
  bloques: [
    {
      titulo: "El problema",
      autoria: "equipo",
      texto: [
        "En Panamá, gran parte del flete se coordina por WhatsApp y llamadas telefónicas. Esa informalidad deja a las empresas sin visibilidad de la carga, expone los pagos a riesgo y vuelve ineficiente encontrar al transportista adecuado.",
        "Panalogix convierte ese proceso en un flujo digital con un pago que solo se libera cuando la entrega queda verificada.",
      ],
    },
    {
      titulo: "Cómo funciona un flete",
      autoria: "equipo",
      pasos: [
        { titulo: "La empresa publica un flete", detalle: "Define origen y destino en el mapa y el pago queda retenido en custodia (escrow) con Stripe." },
        { titulo: "Un transportista lo acepta", detalle: "El transportista aplica al flete y la empresa le asigna el viaje." },
        { titulo: "El viaje avanza por fases", detalle: "Cada cambio de fase exige condiciones: cercanía geográfica, una lista de verificación y un código de un solo uso (OTP)." },
        { titulo: "La entrega se confirma y se libera el pago", detalle: "Con la entrega verificada, el pago llega al transportista mediante Stripe Connect." },
      ],
    },
    {
      titulo: "Pantallas",
      autoria: "mio",
      texto: ["Construí y estructuré las pantallas clave priorizando claridad operativa y usabilidad: landing pública, registro con selección de rol, dashboard de empresa y gestión de publicaciones y entregas."],
      imagenes: [
        { src: `${dir}/landing`, alt: "Landing page", caption: "Landing page pública: propuesta de valor y acceso directo a la plataforma." },
        { src: `${dir}/registro`, alt: "Crear cuenta", caption: "Registro con selección de rol (transportista o empresa) y acceso con Google." },
        { src: `${dir}/dashboard`, alt: "Dashboard de empresa", caption: "Panel de empresa: mapa en vivo, fletes creados, pagos y fletes activos con su estado." },
        { src: `${dir}/publicaciones`, alt: "Publicaciones de fletes", caption: "Publicaciones: filtros por estado, búsqueda por ruta y conteo de postulaciones por flete." },
        { src: `${dir}/entregas`, alt: "Entregas en vivo", caption: "Entregas en vivo, filtradas por estado: por recoger, en camino, en destino o canceladas." },
      ],
    },
    {
      titulo: "Qué incluye hoy",
      autoria: "equipo",
      puntos: [
        "Registro con correo y con Google, con onboarding distinto para empresas y transportistas.",
        "Publicación de fletes con geocodificación en Mapbox y pago en custodia.",
        "Panel de empresa con mapa en vivo y notificaciones en tiempo real con Ably.",
        "Inspección de la carga, códigos de verificación y resúmenes de entrega.",
        "Facturación con tarjeta para empresas y Stripe Connect para transportistas.",
        "Catálogos de vehículos y de tipos de carga.",
        "Endpoints de simulación para pruebas de calidad y pruebas unitarias del dominio.",
      ],
    },
    {
      titulo: "Decisiones técnicas",
      autoria: "equipo",
      decisiones: [
        { titulo: "Código en capas", detalle: "Rutas y API, Server Actions, lógica de negocio, acceso a datos y utilidades de dominio, cada una con una responsabilidad clara." },
        { titulo: "La geografía vive en la base de datos", detalle: "PostgreSQL con PostGIS y Drizzle ORM para las consultas espaciales y las migraciones." },
        { titulo: "Reglas que gobiernan el viaje", detalle: "Las transiciones entre fases dependen de cercanía, lista de verificación y OTP, así que un viaje no avanza sin evidencia." },
        { titulo: "Dominio con pruebas", detalle: "Las reglas del dominio tienen pruebas unitarias con el ejecutor de pruebas nativo de Node.js." },
      ],
    },
    {
      titulo: "Requerimientos, reglas de negocio y documentación",
      autoria: "mio",
      texto: [
        "Participé durante todo el ciclo de vida del proyecto para que las necesidades del sector logístico se tradujeran en interfaces claras y especificaciones precisas para el desarrollo. La lógica de servidor, los pagos, los mapas y el tiempo real fueron implementados por otras personas del equipo.",
      ],
      puntos: [
        "Definí los flujos funcionales para los dos perfiles de usuario: empresas generadoras de carga y transportistas.",
        "Establecí las condiciones de transición entre estados de un flete: por recoger, en camino, en destino y cancelado.",
        "Elaboré la documentación de requerimientos, casos de uso, flujos de proceso y especificaciones funcionales (UML y vistas 4+1) que guiaron la integración con backend, mapas y pasarela de pagos.",
      ],
    },
  ],
  aprendizajes: [
    "Apliqué el ciclo completo de ingeniería de software en un problema comercial real.",
    "Un buen levantamiento de requerimientos y un prototipo frontend bien estructurado reducen ambigüedades antes de programar la lógica de servidor.",
    "Diseñar interfaces pensadas para roles distintos dentro de una misma plataforma logística.",
  ],
};

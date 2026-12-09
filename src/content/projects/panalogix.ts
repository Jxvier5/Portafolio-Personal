import type { Project } from "@/types/content";

const dir = "projects/panalogix";

export const panalogix: Project = {
  slug: "panalogix",
  nombre: { es: "Panalogix — Plataforma digital de gestión de fletes", en: "Panalogix — Digital freight management platform" },
  resumen: {
    es: "Plataforma web que digitaliza el ciclo del transporte de carga terrestre en Panamá: publicación de fletes, postulación, seguimiento por fases, validación de entrega y liberación de pagos.",
    en: "Web platform that digitizes the land cargo transport cycle in Panama: freight posting, applications, phase-by-phase tracking, delivery validation and payment release.",
  },
  showcase: [
    { src: `${dir}/landing`, alt: { es: "Landing page de Panalogix", en: "Panalogix landing page" } },
    { src: `${dir}/dashboard`, alt: { es: "Panel principal de empresa", en: "Company main dashboard" } },
  ],
  heroVisual: {
    imagenes: [
      { src: `${dir}/dashboard`, alt: { es: "Panel principal de empresa en Panalogix", en: "Company main dashboard in Panalogix" } },
      { src: `${dir}/landing`, alt: { es: "Landing page de Panalogix", en: "Panalogix landing page" } },
    ],
  },
  meta: [
    {
      label: { es: "Mi rol", en: "My role" },
      value: { es: "Analista de software, diseño UI/UX y prototipado frontend", en: "Software analyst, UI/UX design and frontend prototyping" },
    },
    {
      label: { es: "Tipo", en: "Type" },
      value: { es: "Plataforma web · prototipo funcional avanzado (MVP técnico)", en: "Web platform · advanced working prototype (technical MVP)" },
    },
    {
      label: { es: "Mercado", en: "Market" },
      value: { es: "Transporte de carga terrestre en Panamá", en: "Land cargo transport in Panama" },
    },
    { label: { es: "Periodo", en: "Period" }, value: { es: "Mar 2026 – Jul 2026", en: "Mar 2026 – Jul 2026" } },
  ],
  miStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", { es: "Prototipado UI/UX", en: "UI/UX prototyping" }, "UML / Vistas 4+1"],
  stackCompleto: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "PostgreSQL + PostGIS", "Drizzle ORM", "Stripe", "Mapbox", "Ably"],
  bloques: [
    {
      titulo: { es: "El problema", en: "The problem" },
      autoria: "equipo",
      texto: [
        {
          es: "En Panamá, gran parte del flete se coordina por WhatsApp y llamadas telefónicas. Esa informalidad deja a las empresas sin visibilidad de la carga, expone los pagos a riesgo y vuelve ineficiente encontrar al transportista adecuado.",
          en: "In Panama, much of the freight is coordinated through WhatsApp and phone calls. That informality leaves companies with no visibility of their cargo, exposes payments to risk and makes finding the right carrier inefficient.",
        },
        {
          es: "Panalogix convierte ese proceso en un flujo digital con un pago que solo se libera cuando la entrega queda verificada.",
          en: "Panalogix turns that process into a digital flow where payment is only released once delivery is verified.",
        },
      ],
    },
    {
      titulo: { es: "Cómo funciona un flete", en: "How a shipment works" },
      autoria: "equipo",
      pasos: [
        {
          titulo: { es: "La empresa publica un flete", en: "The company posts a shipment" },
          detalle: {
            es: "Define origen y destino en el mapa y el pago queda retenido en custodia (escrow) con Stripe.",
            en: "It sets origin and destination on the map and the payment is held in escrow with Stripe.",
          },
        },
        {
          titulo: { es: "Un transportista lo acepta", en: "A carrier accepts it" },
          detalle: {
            es: "El transportista aplica al flete y la empresa le asigna el viaje.",
            en: "The carrier applies to the shipment and the company assigns the trip.",
          },
        },
        {
          titulo: { es: "El viaje avanza por fases", en: "The trip moves through phases" },
          detalle: {
            es: "Cada cambio de fase exige condiciones: cercanía geográfica, una lista de verificación y un código de un solo uso (OTP).",
            en: "Each phase change requires conditions: geographic proximity, a checklist and a one-time code (OTP).",
          },
        },
        {
          titulo: { es: "La entrega se confirma y se libera el pago", en: "Delivery is confirmed and payment is released" },
          detalle: {
            es: "Con la entrega verificada, el pago llega al transportista mediante Stripe Connect.",
            en: "Once delivery is verified, the payment reaches the carrier through Stripe Connect.",
          },
        },
      ],
    },
    {
      titulo: { es: "Pantallas", en: "Screens" },
      autoria: "mio",
      texto: [
        {
          es: "Construí y estructuré las pantallas clave priorizando claridad operativa y usabilidad: landing pública, registro con selección de rol, dashboard de empresa y gestión de publicaciones y entregas.",
          en: "I built and structured the key screens, prioritizing operational clarity and usability: public landing page, sign-up with role selection, company dashboard and management of listings and deliveries.",
        },
      ],
      imagenes: [
        {
          src: `${dir}/landing`,
          alt: { es: "Landing page", en: "Landing page" },
          caption: { es: "Landing page pública: propuesta de valor y acceso directo a la plataforma.", en: "Public landing page: value proposition and direct access to the platform." },
        },
        {
          src: `${dir}/registro`,
          alt: { es: "Crear cuenta", en: "Create account" },
          caption: { es: "Registro con selección de rol (transportista o empresa) y acceso con Google.", en: "Sign-up with role selection (carrier or company) and Google sign-in." },
        },
        {
          src: `${dir}/dashboard`,
          alt: { es: "Dashboard de empresa", en: "Company dashboard" },
          caption: { es: "Panel de empresa: mapa en vivo, fletes creados, pagos y fletes activos con su estado.", en: "Company dashboard: live map, created shipments, payments and active shipments with their status." },
        },
        {
          src: `${dir}/publicaciones`,
          alt: { es: "Publicaciones de fletes", en: "Shipment listings" },
          caption: { es: "Publicaciones: filtros por estado, búsqueda por ruta y conteo de postulaciones por flete.", en: "Listings: filters by status, route search and application count per shipment." },
        },
        {
          src: `${dir}/entregas`,
          alt: { es: "Entregas en vivo", en: "Live deliveries" },
          caption: { es: "Entregas en vivo, filtradas por estado: por recoger, en camino, en destino o canceladas.", en: "Live deliveries, filtered by status: to pick up, on the way, at destination or cancelled." },
        },
      ],
    },
    {
      titulo: { es: "Qué incluye hoy", en: "What it includes today" },
      autoria: "equipo",
      puntos: [
        { es: "Registro con correo y con Google, con onboarding distinto para empresas y transportistas.", en: "Sign-up with email and Google, with a different onboarding for companies and carriers." },
        { es: "Publicación de fletes con geocodificación en Mapbox y pago en custodia.", en: "Shipment posting with Mapbox geocoding and escrow payment." },
        { es: "Panel de empresa con mapa en vivo y notificaciones en tiempo real con Ably.", en: "Company dashboard with a live map and real-time notifications with Ably." },
        { es: "Inspección de la carga, códigos de verificación y resúmenes de entrega.", en: "Cargo inspection, verification codes and delivery summaries." },
        { es: "Facturación con tarjeta para empresas y Stripe Connect para transportistas.", en: "Card billing for companies and Stripe Connect for carriers." },
        { es: "Catálogos de vehículos y de tipos de carga.", en: "Catalogs of vehicles and cargo types." },
        { es: "Endpoints de simulación para pruebas de calidad y pruebas unitarias del dominio.", en: "Simulation endpoints for quality testing and domain unit tests." },
      ],
    },
    {
      titulo: { es: "Decisiones técnicas", en: "Technical decisions" },
      autoria: "equipo",
      decisiones: [
        {
          titulo: { es: "Código en capas", en: "Layered code" },
          detalle: {
            es: "Rutas y API, Server Actions, lógica de negocio, acceso a datos y utilidades de dominio, cada una con una responsabilidad clara.",
            en: "Routes and API, Server Actions, business logic, data access and domain utilities, each with a clear responsibility.",
          },
        },
        {
          titulo: { es: "La geografía vive en la base de datos", en: "Geography lives in the database" },
          detalle: {
            es: "PostgreSQL con PostGIS y Drizzle ORM para las consultas espaciales y las migraciones.",
            en: "PostgreSQL with PostGIS and Drizzle ORM for spatial queries and migrations.",
          },
        },
        {
          titulo: { es: "Reglas que gobiernan el viaje", en: "Rules that govern the trip" },
          detalle: {
            es: "Las transiciones entre fases dependen de cercanía, lista de verificación y OTP, así que un viaje no avanza sin evidencia.",
            en: "Phase transitions depend on proximity, a checklist and an OTP, so a trip never advances without evidence.",
          },
        },
        {
          titulo: { es: "Dominio con pruebas", en: "Tested domain" },
          detalle: {
            es: "Las reglas del dominio tienen pruebas unitarias con el ejecutor de pruebas nativo de Node.js.",
            en: "The domain rules have unit tests using Node.js's native test runner.",
          },
        },
      ],
    },
    {
      titulo: { es: "Requerimientos, reglas de negocio y documentación", en: "Requirements, business rules and documentation" },
      autoria: "mio",
      texto: [
        {
          es: "Participé durante todo el ciclo de vida del proyecto para que las necesidades del sector logístico se tradujeran en interfaces claras y especificaciones precisas para el desarrollo. La lógica de servidor, los pagos, los mapas y el tiempo real fueron implementados por otras personas del equipo.",
          en: "I took part throughout the project lifecycle so that the needs of the logistics sector were turned into clear interfaces and precise specifications for development. Server logic, payments, maps and real time were implemented by other team members.",
        },
      ],
      puntos: [
        { es: "Definí los flujos funcionales para los dos perfiles de usuario: empresas generadoras de carga y transportistas.", en: "I defined the functional flows for the two user profiles: cargo-generating companies and carriers." },
        { es: "Establecí las condiciones de transición entre estados de un flete: por recoger, en camino, en destino y cancelado.", en: "I set the transition conditions between shipment states: to pick up, on the way, at destination and cancelled." },
        {
          es: "Elaboré la documentación de requerimientos, casos de uso, flujos de proceso y especificaciones funcionales (UML y vistas 4+1) que guiaron la integración con backend, mapas y pasarela de pagos.",
          en: "I wrote the requirements documentation, use cases, process flows and functional specifications (UML and 4+1 views) that guided the integration with the backend, maps and payment gateway.",
        },
      ],
    },
  ],
  aprendizajes: [
    { es: "Apliqué el ciclo completo de ingeniería de software en un problema comercial real.", en: "I applied the full software engineering cycle to a real business problem." },
    {
      es: "Un buen levantamiento de requerimientos y un prototipo frontend bien estructurado reducen ambigüedades antes de programar la lógica de servidor.",
      en: "Good requirements gathering and a well-structured frontend prototype reduce ambiguity before server logic is coded.",
    },
    { es: "Diseñar interfaces pensadas para roles distintos dentro de una misma plataforma logística.", en: "Designing interfaces for different roles within the same logistics platform." },
  ],
};
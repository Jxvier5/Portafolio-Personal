import type { Project } from "@/types/content";

const dir = "projects/tour-in-panama";

export const tourInPanama: Project = {
  slug: "tour-in-panama",
  nombre: { es: "Tour In Panama — App móvil de turismo", en: "Tour In Panama — Mobile tourism app" },
  resumen: {
    es: "Aplicación móvil para descubrir experiencias turísticas en Panamá, consultar actividades cercanas según la ubicación, organizar itinerarios y dejar valoraciones.",
    en: "Mobile app to discover tourist experiences in Panama, find nearby activities based on location, organize itineraries and leave reviews.",
  },
  showcase: [
    { src: `${dir}/home`, alt: { es: "Pantalla principal", en: "Home screen" } },
    { src: `${dir}/explorar`, alt: { es: "Explorar por categoría", en: "Explore by category" } },
    { src: `${dir}/provincia`, alt: { es: "Pantalla de una provincia", en: "Province screen" } },
  ],
  heroVisual: {
    imagenes: [
      { src: `${dir}/home`, alt: { es: "Pantalla principal", en: "Home screen" } },
      { src: `${dir}/explorar`, alt: { es: "Explorar por categoría", en: "Explore by category" } },
      { src: `${dir}/provincia`, alt: { es: "Pantalla de una provincia", en: "Province screen" } },
    ],
  },
  repo: "https://github.com/Jxvier5/TourIn-Panama-master.git",
  meta: [
    {
      label: { es: "Mi rol", en: "My role" },
      value: { es: "Desarrollador mobile frontend (vistas, filtros, ubicación y componentes)", en: "Mobile frontend developer (views, filters, location and components)" },
    },
    { label: { es: "Tipo", en: "Type" }, value: { es: "Aplicación móvil", en: "Mobile app" } },
    {
      label: { es: "Origen", en: "Origin" },
      value: { es: "Proyecto final · Desarrollo de Software VI (UTP)", en: "Final project · Software Development VI (UTP)" },
    },
  ],
  miStack: ["React Native", "Expo", "TypeScript", { es: "Geolocalización", en: "Geolocation" }],
  stackCompleto: [{ es: "API REST con FastAPI", en: "REST API with FastAPI" }, "PostgreSQL / Supabase"],
  bloques: [
    {
      titulo: { es: "El problema", en: "The problem" },
      autoria: "equipo",
      texto: [
        {
          es: "Quienes buscan actividades turísticas en Panamá suelen encontrar información dispersa, sin una herramienta móvil centralizada que permita filtrar experiencias por región o cercanía, explorar recomendaciones y organizar el recorrido desde el teléfono.",
          en: "People looking for tourist activities in Panama usually find scattered information, with no centralized mobile tool to filter experiences by region or proximity, browse recommendations and organize the trip from their phone.",
        },
      ],
    },
    {
      titulo: { es: "Cómo se usa la app", en: "How the app is used" },
      autoria: "equipo",
      pasos: [
        {
          titulo: { es: "Descubre", en: "Discover" },
          detalle: { es: "Explora experiencias y lugares recomendados desde la pantalla principal.", en: "Browse experiences and recommended places from the home screen." },
        },
        {
          titulo: { es: "Filtra", en: "Filter" },
          detalle: {
            es: "Elige una región o comarca, o consulta actividades cercanas según la ubicación del dispositivo.",
            en: "Pick a region or indigenous territory, or look up nearby activities based on the device's location.",
          },
        },
        {
          titulo: { es: "Organiza", en: "Organize" },
          detalle: { es: "Arma itinerarios personalizados con las actividades elegidas.", en: "Build personalized itineraries with the chosen activities." },
        },
        {
          titulo: { es: "Valora", en: "Review" },
          detalle: { es: "Deja valoraciones de las experiencias para ayudar a otros viajeros.", en: "Leave reviews of the experiences to help other travelers." },
        },
      ],
    },
    {
      titulo: { es: "Pantallas", en: "Screens" },
      autoria: "mio",
      texto: [{ es: "Vistas que desarrollé en React Native con Expo y TypeScript.", en: "Views I built with React Native, Expo and TypeScript." }],
      imagenes: [
        { src: `${dir}/login`, alt: { es: "Inicio de sesión", en: "Sign in" }, caption: { es: "Inicio de sesión.", en: "Sign in." } },
        {
          src: `${dir}/explorar`,
          alt: { es: "Explorar por categoría", en: "Explore by category" },
          caption: { es: "Explorar por categoría y actividades cercanas.", en: "Explore by category and nearby activities." },
        },
        { src: `${dir}/home`, alt: "Home", caption: { es: "Home: regiones de Panamá.", en: "Home: regions of Panama." } },
        {
          src: `${dir}/home-regiones`,
          alt: { es: "Home, más regiones", en: "Home, more regions" },
          caption: { es: "Home: navegación entre regiones.", en: "Home: navigation between regions." },
        },
        {
          src: `${dir}/provincia`,
          alt: { es: "Pantalla de una provincia", en: "Province screen" },
          caption: { es: "Pantalla al entrar a una provincia o comarca.", en: "Screen when entering a province or indigenous territory." },
        },
      ],
    },
    {
      titulo: { es: "Decisiones técnicas", en: "Technical decisions" },
      autoria: "equipo",
      decisiones: [
        {
          titulo: { es: "Frontend y backend separados", en: "Separate frontend and backend" },
          detalle: {
            es: "La interfaz móvil consume una API REST desarrollada por otro integrante con FastAPI y PostgreSQL/Supabase.",
            en: "The mobile interface consumes a REST API built by another team member with FastAPI and PostgreSQL/Supabase.",
          },
        },
        {
          titulo: { es: "Componentes modulares y tipados", en: "Modular, typed components" },
          detalle: {
            es: "Componentes reutilizables en TypeScript para el encabezado y las opciones de perfil, para mantener el código limpio.",
            en: "Reusable TypeScript components for the header and profile options, to keep the code clean.",
          },
        },
        {
          titulo: { es: "Ubicación con permisos explícitos", en: "Location with explicit permissions" },
          detalle: {
            es: "Gestión de permisos de ubicación del dispositivo para acompañar la exploración basada en posición.",
            en: "Handling of the device's location permissions to support position-based exploration.",
          },
        },
        {
          titulo: { es: "Exploración por región", en: "Exploration by region" },
          detalle: {
            es: "Filtros por región y vistas de actividades cercanas como eje de la navegación.",
            en: "Region filters and nearby-activity views as the backbone of the navigation.",
          },
        },
      ],
    },
    {
      titulo: { es: "Mi contribución", en: "My contribution" },
      autoria: "mio",
      texto: [
        {
          es: "Me encargué del frontend móvil. El backend y la base de datos fueron desarrollados por otro integrante del equipo.",
          en: "I was in charge of the mobile frontend. The backend and the database were built by another team member.",
        },
      ],
      puntos: [
        { es: "Vista principal y vistas de recomendación de lugares y experiencias.", en: "Home view and views recommending places and experiences." },
        { es: "Filtros por región y exploración de actividades cercanas a la ubicación del usuario.", en: "Region filters and exploration of activities near the user's location." },
        { es: "Gestión de permisos de ubicación, controles de ubicación y manejo de eventos táctiles.", en: "Location permission handling, location controls and touch event handling." },
        { es: "Componentes reutilizables tipados para el encabezado y las opciones de perfil.", en: "Typed reusable components for the header and profile options." },
      ],
    },
  ],
  aprendizajes: [
    { es: "Trabajar con componentes tipados y organizar pantallas orientadas al descubrimiento y filtrado de lugares.", en: "Working with typed components and organizing screens focused on discovering and filtering places." },
    { es: "Manejar permisos de ubicación en dispositivos móviles.", en: "Handling location permissions on mobile devices." },
    { es: "Coordinar el frontend con el trabajo de backend del equipo.", en: "Coordinating the frontend with the team's backend work." },
  ],
};
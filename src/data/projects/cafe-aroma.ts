import type { Project } from "@/types/content";

const dir = "projects/cafe-aroma";

export const cafeAroma: Project = {
  slug: "cafe-aroma",
  nombre: {
    es: "Café Aroma — Plataforma de pedidos para cafetería",
    en: "Café Aroma — Ordering platform for a coffee shop",
  },
  resumen: {
    es: "Aplicación web full stack para una cafetería-panadería: los clientes arman su pedido desde el celular y lo retiran sin filas, el personal gestiona la cola en tiempo real y el administrador controla productos, equipo y ventas.",
    en: "Full stack web app for a coffee shop and bakery: customers build their order from their phone and pick it up without waiting in line, staff manage the queue in real time, and the admin controls products, team and sales.",
  },
  showcase: [
    { src: `${dir}/landing`, alt: { es: "Página de inicio", en: "Home page" } },
    { src: `${dir}/menu`, alt: { es: "Menú de productos", en: "Product menu" } },
    { src: `${dir}/dashboard`, alt: { es: "Cola de pedidos del personal", en: "Staff order queue" } },
  ],
  heroVisual: {
    imagenes: [
      { src: `${dir}/landing`, alt: { es: "Página de inicio", en: "Home page" } },
      { src: `${dir}/menu`, alt: { es: "Menú de productos", en: "Product menu" } },
      { src: `${dir}/dashboard`, alt: { es: "Cola de pedidos del personal", en: "Staff order queue" } },
    ],
  },
  repo: "https://github.com/Jxvier5/cafe-aroma.git",
  meta: [
    {
      label: { es: "Mi rol", en: "My role" },
      value: {
        es: "Desarrollador full stack (diseño, frontend, API, base de datos y seguridad)",
        en: "Full stack developer (design, frontend, API, database and security)",
      },
    },
    { label: { es: "Tipo", en: "Type" }, value: { es: "Aplicación web mobile-first", en: "Mobile-first web app" } },
    {
      label: { es: "Origen", en: "Origin" },
      value: {
        es: "Proyecto personal para practicar y aprender desarrollo full stack",
        en: "Personal project to practice and learn full stack development",
      },
    },
  ],
  miStack: ["React", "Vite", "Tailwind CSS", "React Router", "FastAPI", "Python", "MySQL"],
  stackCompleto: ["SQLAlchemy", "Pydantic", "JWT", "bcrypt", "Pillow"],
  bloques: [
    {
      titulo: { es: "El problema", en: "The problem" },
      autoria: "mio",
      texto: [
        {
          es: "En muchas cafeterías pequeñas los pedidos se toman a mano o por mensajes, el inventario se lleva de memoria y las filas en hora pico generan errores y demoras. Quería construir un sistema completo, desde el menú del cliente hasta el panel interno, para entender cómo se conectan todas las piezas de una aplicación real.",
          en: "In many small coffee shops, orders are taken by hand or through messages, inventory is tracked from memory and peak-hour lines cause mistakes and delays. I wanted to build a complete system, from the customer's menu to the internal panel, to understand how all the pieces of a real application fit together.",
        },
      ],
    },
    {
      titulo: { es: "Cómo se usa la app", en: "How the app is used" },
      autoria: "mio",
      pasos: [
        {
          titulo: { es: "Explora", en: "Browse" },
          detalle: {
            es: "El cliente navega el menú por categorías y busca productos sin necesidad de cuenta.",
            en: "The customer browses the menu by category and searches for products without needing an account.",
          },
        },
        {
          titulo: { es: "Personaliza", en: "Customize" },
          detalle: {
            es: "Elige cantidad y agrega notas por producto (sin azúcar, leche de avena, extra caliente…).",
            en: "Picks a quantity and adds notes per product (no sugar, oat milk, extra hot…).",
          },
        },
        {
          titulo: { es: "Pide", en: "Order" },
          detalle: {
            es: "Revisa el carrito, inicia sesión o se registra al llegar al checkout y confirma el pedido en su sucursal.",
            en: "Reviews the cart, signs in or registers at checkout and confirms the order at their branch.",
          },
        },
        {
          titulo: { es: "Sigue y retira", en: "Track and pick up" },
          detalle: {
            es: "Ve el estado de su pedido en tiempo real (Pendiente, Preparando, Listo) y lo retira cuando esté listo.",
            en: "Sees the order status in real time (Pending, Preparing, Ready) and picks it up when it's ready.",
          },
        },
      ],
    },
    {
      titulo: { es: "Pantallas", en: "Screens" },
      autoria: "mio",
      texto: [
        {
          es: "Tres experiencias distintas según el rol: cliente, trabajador y administrador.",
          en: "Three different experiences depending on the role: customer, worker and admin.",
        },
      ],
      imagenes: [
        {
          src: `${dir}/home`,
          alt: { es: "Página de inicio", en: "Home page" },
          caption: { es: "Inicio: banner, beneficios y sucursales, todo editable desde un archivo de configuración.", en: "Home: banner, benefits and branches, all editable from a config file." },
        },
        {
          src: `${dir}/menu`,
          alt: { es: "Menú de productos", en: "Product menu" },
          caption: { es: "Menú con categorías, búsqueda y tarjetas circulares.", en: "Menu with categories, search and circular cards." },
        },
        {
          src: `${dir}/producto-notas`,
          alt: { es: "Hoja de personalización de producto", en: "Product customization sheet" },
          caption: { es: "Hoja inferior para elegir cantidad y agregar notas al producto.", en: "Bottom sheet to choose quantity and add notes to the product." },
        },
        {
          src: `${dir}/carrito`,
          alt: { es: "Carrito de compras", en: "Shopping cart" },
          caption: { es: "Carrito persistente con subtotal e impuesto estimado.", en: "Persistent cart with subtotal and estimated tax." },
        },
        {
          src: `${dir}/mis-pedidos`,
          alt: { es: "Seguimiento de pedidos", en: "Order tracking" },
          caption: { es: "Seguimiento del pedido con barra de progreso por estado.", en: "Order tracking with a progress bar per status." },
        },
        {
          src: `${dir}/cola-staff`,
          alt: { es: "Cola de pedidos del personal", en: "Staff order queue" },
          caption: { es: "Vista del trabajador: cola por estado con un botón para avanzar cada pedido.", en: "Worker view: queue by status with a button to advance each order." },
        },
        {
          src: `${dir}/stock-staff`,
          alt: { es: "Control rápido de stock", en: "Quick stock control" },
          caption: { es: "Control rápido de stock y disponibilidad del día.", en: "Quick control of stock and daily availability." },
        },
        {
          src: `${dir}/panel-admin`,
          alt: { es: "Panel de administración", en: "Admin panel" },
          caption: { es: "Panel del administrador con ventas del día, órdenes activas y bajo stock.", en: "Admin panel with daily sales, active orders and low stock." },
        },
        {
          src: `${dir}/equipo`,
          alt: { es: "Gestión de equipo", en: "Team management" },
          caption: { es: "Gestión de empleados: crear cuentas, cambiar roles y desactivar usuarios.", en: "Team management: create accounts, change roles and deactivate users." },
        },
      ],
    },
    {
      titulo: { es: "Decisiones técnicas", en: "Technical decisions" },
      autoria: "mio",
      decisiones: [
        {
          titulo: { es: "Roles con permisos reales (RBAC)", en: "Real role-based permissions (RBAC)" },
          detalle: {
            es: "Tres roles (cliente, trabajador, admin). El backend valida el usuario y su rol contra la base de datos en cada petición, así desactivar una cuenta o cambiar un rol surte efecto de inmediato. En el frontend, un ProtectedRoute con layouts separados evita que cada rol vea pantallas que no le corresponden.",
            en: "Three roles (customer, worker, admin). The backend checks the user and role against the database on every request, so deactivating an account or changing a role takes effect immediately. On the frontend, a ProtectedRoute with separate layouts keeps each role away from screens that aren't theirs.",
          },
        },
        {
          titulo: { es: "El servidor nunca confía en el precio del cliente", en: "The server never trusts the client's price" },
          detalle: {
            es: "El total que muestra el carrito es solo un estimado. Al crear el pedido, el backend lee los precios de la base de datos, recalcula subtotal e impuesto y descuenta el stock en una sola transacción, con bloqueo de filas para evitar vender de más.",
            en: "The total shown in the cart is only an estimate. When creating the order, the backend reads prices from the database, recalculates subtotal and tax and deducts stock in a single transaction, with row locking to avoid overselling.",
          },
        },
        {
          titulo: { es: "Máquina de estados del pedido", en: "Order state machine" },
          detalle: {
            es: "Los pedidos solo pueden avanzar Pendiente → Preparando → Listo → Entregado, o cancelarse (lo que devuelve el stock). Los saltos inválidos se rechazan en el backend, y la interfaz solo ofrece las opciones permitidas.",
            en: "Orders can only move Pending → Preparing → Ready → Delivered, or be cancelled (which returns the stock). Invalid jumps are rejected by the backend, and the UI only offers the allowed options.",
          },
        },
        {
          titulo: { es: "Carrito global persistente", en: "Persistent global cart" },
          detalle: {
            es: "Un CartContext con useReducer guarda el carrito en localStorage, valida los datos al cargarlos y mantiene el contador del navbar en tiempo real. Al cerrar sesión se limpia solo la sesión, no el carrito.",
            en: "A CartContext built with useReducer saves the cart to localStorage, validates the data on load and keeps the navbar counter live. Logging out clears only the session, not the cart.",
          },
        },
        {
          titulo: { es: "Todo el contenido editable desde un archivo", en: "All content editable from one file" },
          detalle: {
            es: "Textos, banners, sucursales, horarios, moneda e impuestos viven en brandConfig.js y los colores en un bloque @theme, así que cambiar la identidad del sitio no requiere tocar la lógica de los componentes.",
            en: "Texts, banners, branches, hours, currency and taxes live in brandConfig.js and colors in an @theme block, so changing the site's identity doesn't require touching component logic.",
          },
        },
        {
          titulo: { es: "Subida segura de imágenes", en: "Secure image uploads" },
          detalle: {
            es: "Se acepta cualquier formato de imagen real, pero el servidor la valida, limita su tamaño, la redimensiona y la guarda como WebP con nombre aleatorio. Se descarta SVG a propósito porque puede contener scripts.",
            en: "Any real image format is accepted, but the server validates it, limits its size, resizes it and saves it as WebP with a random name. SVG is deliberately rejected because it can contain scripts.",
          },
        },
        {
          titulo: { es: "Arquitectura por capas", en: "Layered architecture" },
          detalle: {
            es: "En el backend separé Router (HTTP), Service (reglas de negocio) y Repository (consultas), con esquemas de Pydantic que validan toda la entrada. Esto hace que cada regla viva en un solo lugar y sea fácil de mantener.",
            en: "In the backend I separated Router (HTTP), Service (business rules) and Repository (queries), with Pydantic schemas validating all input. This keeps each rule in a single place and easy to maintain.",
          },
        },
        {
          titulo: { es: "Mobile-first", en: "Mobile-first" },
          detalle: {
            es: "Barra de pestañas inferior para usar con una mano, hojas inferiores en lugar de modales en el celular, respeto de las áreas seguras del dispositivo y una base lista para convertirse en PWA.",
            en: "Bottom tab bar for one-handed use, bottom sheets instead of modals on phones, respect for device safe areas and a base ready to become a PWA.",
          },
        },
      ],
    },
    {
      titulo: { es: "Mi contribución", en: "My contribution" },
      autoria: "mio",
      texto: [
        {
          es: "Proyecto individual: diseñé y desarrollé todo, desde la base de datos hasta la interfaz.",
          en: "Solo project: I designed and built everything, from the database to the interface.",
        },
      ],
      puntos: [
        { es: "API REST con FastAPI, SQLAlchemy y MySQL, organizada en capas Router, Service y Repository.", en: "REST API with FastAPI, SQLAlchemy and MySQL, organized in Router, Service and Repository layers." },
        { es: "Autenticación con JWT y bcrypt, control de roles y límite de intentos de inicio de sesión.", en: "Authentication with JWT and bcrypt, role control and login attempt limiting." },
        { es: "Flujo de compra completo: menú, carrito persistente, checkout y creación de pedidos con control de stock.", en: "Complete purchase flow: menu, persistent cart, checkout and order creation with stock control." },
        { es: "Tres paneles según el rol, con enrutamiento protegido y carga diferida de los paneles internos.", en: "Three panels by role, with protected routing and lazy loading of the internal panels." },
        { es: "Cola de pedidos en tiempo real para el personal y gestión de productos, equipo y registros para el administrador.", en: "Real-time order queue for staff and management of products, team and records for the admin." },
        { es: "Diseño de la interfaz mobile-first, la base de datos, la migración SQL y la documentación del README.", en: "Mobile-first UI design, the database, the SQL migration and the README documentation." },
      ],
    },
  ],
  aprendizajes: [
    { es: "Diseñar un sistema de roles y permisos de punta a punta, validándolo en el backend y no solo en la interfaz.", en: "Designing a role and permission system end to end, enforcing it in the backend and not just in the UI." },
    { es: "Proteger la lógica de negocio: recalcular totales en el servidor y manejar el stock con transacciones.", en: "Protecting business logic: recalculating totals on the server and handling stock with transactions." },
    { es: "Estructurar un proyecto grande por capas y por contextos para que siga siendo mantenible al crecer.", en: "Structuring a large project by layers and contexts so it stays maintainable as it grows." },
    { es: "Pensar la experiencia de usuario desde el celular primero, no como una adaptación posterior.", en: "Designing the user experience for the phone first, not as a later adaptation." },
  ],
};
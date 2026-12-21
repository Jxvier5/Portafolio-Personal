import type { SkillGroup } from "@/types/content";

/** `categoria` e `items` aceptan string (igual en ambos idiomas) o { es, en }. */
export const skills: SkillGroup[] = [
  { categoria: { es: "Lenguajes", en: "Languages" }, items: ["Python", "MicroPython", "JavaScript", "TypeScript", "Java", "C#", "PHP", "SQL", "HTML5", "CSS3"] },
  {
    categoria: { es: "Frontend y móvil", en: "Frontend & mobile" },
    items: ["React", "React Native", "Expo", "Vite", "Tailwind CSS", "TanStack Query", "Astro", { es: "Diseño UI/UX responsivo", en: "Responsive UI/UX design" }],
  },
  {
    categoria: { es: "Backend y APIs", en: "Backend & APIs" },
    items: ["FastAPI", { es: "Diseño y consumo de APIs REST", en: "REST API design and consumption" }],
  },
  { categoria: { es: "Bases de datos y datos", en: "Databases & data" }, items: ["PostgreSQL", "SQL Server", "MySQL", "MariaDB", "SQLAlchemy", "pandas", "Excel"] },
  {
    categoria: { es: "QA y seguridad", en: "QA & security" },
    items: [
      { es: "Validación de entradas y esquemas (Pydantic v2)", en: "Input and schema validation (Pydantic v2)" },
      { es: "Pruebas unitarias, de integración y regresión (pytest)", en: "Unit, integration and regression testing (pytest)" },
      { es: "Matrices de trazabilidad", en: "Traceability matrices" },
      { es: "Autenticación JWT y control de roles (RBAC)", en: "JWT authentication & role-based access control (RBAC)" },
    ],
  },
  {
    categoria: { es: "IA y automatización", en: "AI & automation" },
    items: ["Claude (Anthropic)", "Claude Code", "GitHub Copilot", "Gemini API (google-genai)", { es: "Automatizaciones", en: "Automations" }],
  },
  {
    categoria: { es: "DevOps, herramientas e IoT", en: "DevOps, tools & IoT" },
    items: ["Git", "GitHub", "Docker", "Linux", "Shell scripting", "UML", "MQTT", "ESP32"],
  },
  {
    categoria: { es: "Gestión", en: "Management" },
    items: [
      "Scrum",
      { es: "Metodologías ágiles y tradicionales (PMBOK)", en: "Agile and traditional methodologies (PMBOK)" },
      { es: "Levantamiento de requerimientos", en: "Requirements gathering" },
      { es: "Casos de uso", en: "Use cases" },
    ],
  },
];
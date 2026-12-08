import type { SkillGroup } from "@/types/content";

export const skills: SkillGroup[] = [
  { categoria: "Lenguajes", items: ["Python", "MicroPython", "JavaScript", "TypeScript", "Java", "C#", "PHP", "SQL", "HTML5", "CSS3"] },
  { categoria: "Frontend y móvil", items: ["React", "React Native", "Expo", "Tailwind CSS", "TanStack Query", "Diseño UI/UX responsivo"] },
  { categoria: "Backend y APIs", items: ["PHP", "Diseño y consumo de APIs REST"] },
  { categoria: "Bases de datos y datos", items: ["PostgreSQL", "SQL Server", "MySQL", "MariaDB", "pandas", "Excel"] },
  { categoria: "QA y seguridad", items: ["Pruebas unitarias, de integración y regresión", "Matrices de trazabilidad", "Validación de entradas", "Autenticación"] },
  { categoria: "IA y automatización", items: ["Claude (Anthropic)", "Claude Code", "GitHub Copilot", "Automatizaciones"] },
  { categoria: "DevOps, herramientas e IoT", items: ["Git", "GitHub", "Docker", "Linux", "Shell scripting", "UML", "MQTT", "ESP32"] },
  { categoria: "Gestión", items: ["Scrum", "Metodologías ágiles y tradicionales (PMBOK)", "Levantamiento de requerimientos", "Casos de uso"] },
];

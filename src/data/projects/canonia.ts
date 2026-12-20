import type { Project } from "@/types/content";

export const canonia: Project = {
  slug: "canonia",
  repo: "https://github.com/Jxvier5/Canonia",
  nombre: {
    es: "Canonia — Sistema de revisión y verificación automática de datos",
    en: "Canonia — Automated data review and verification system",
  },
  resumen: {
    es: "Servicio stateless en FastAPI que normaliza lotes CSV/JSON (y opcionalmente PDF/imagen con Gemini), aplica reglas deterministas y estadística, y emite un reporte JSON reproducible con triple hash SHA-256.",
    en: "Stateless FastAPI service that normalizes CSV/JSON batches (and optionally PDF/images with Gemini), runs deterministic and statistical checks, and outputs a reproducible JSON report with triple SHA-256 hashing.",
  },
  meta: [
    {
      label: { es: "Mi rol", en: "My role" },
      value: { es: "Diseño de arquitectura, backend y QA", en: "Architecture design, backend and QA" },
    },
    {
      label: { es: "Tipo", en: "Type" },
      value: { es: "Microservicio stateless · API REST", en: "Stateless microservice · REST API" },
    },
    {
      label: { es: "Dominio", en: "Domain" },
      value: { es: "Calidad de datos, trazabilidad e IA opcional", en: "Data quality, traceability and optional AI" },
    },
    {
      label: { es: "Periodo", en: "Period" },
      value: { es: "Dic 2026", en: "Dec 2026" },
    },
  ],
  miStack: ["Python", "FastAPI", "Pydantic v2", "pandas", "pytest", "Docker"],
  stackCompleto: [
    "Python",
    "FastAPI",
    "Uvicorn",
    "python-multipart",
    "Pydantic v2",
    "pandas",
    "pytest",
    "Docker / Compose",
    "google-genai (opcional)",
  ],
  bloques: [
    {
      titulo: { es: "El problema", en: "The problem" },
      autoria: "mio",
      texto: [
        {
          es: "Los lotes tabulares y exportaciones operativas suelen llegar con nulos, duplicados, formatos rotos o valores atípicos que contaminan análisis o cargas posteriores.",
          en: "Tabular batches and operational exports often arrive with nulls, duplicates, broken formats or outliers that corrupt downstream analysis or imports.",
        },
        {
          es: "Canonia separa la validación y el cálculo numérico de cualquier capa narrativa para que la misma entrada y las mismas reglas produzcan siempre la misma evidencia.",
          en: "Canonia separates validation and numeric computation from any narrative layer so the same input and rules always produce the exact same evidence.",
        },
      ],
    },
    {
      titulo: { es: "Cómo funciona el pipeline", en: "How the pipeline works" },
      pasos: [
        {
          titulo: { es: "Custodia y reglas", en: "Custody and rules" },
          detalle: {
            es: "Calcula raw_file_sha256, carga y valida rules/default_rules.json y obtiene rules_sha256 sobre su forma canónica.",
            en: "Computes raw_file_sha256, loads and validates rules/default_rules.json, and derives rules_sha256 from its canonical form.",
          },
        },
        {
          titulo: { es: "Ingesta y normalización", en: "Ingestion and normalization" },
          detalle: {
            es: "Procesa CSV/JSON offline o extrae PDF/imagen con Gemini (source: ai_extracted) y calcula normalized_payload_sha256.",
            en: "Processes CSV/JSON offline or extracts PDF/images with Gemini (source: ai_extracted) and computes normalized_payload_sha256.",
          },
        },
        {
          titulo: { es: "Reglas deterministas", en: "Deterministic rules" },
          detalle: {
            es: "Evalúa ERR_NULL, ERR_TYPE, ERR_DATE y ERR_DUP conservando índice original e identificador de registro.",
            en: "Evaluates ERR_NULL, ERR_TYPE, ERR_DATE and ERR_DUP while preserving original row index and record ID.",
          },
        },
        {
          titulo: { es: "Estadística y reporte", en: "Statistics and report" },
          detalle: {
            es: "Filtra nulos, ERR_TYPE y montos ≤ 0 para IQR/Z-Score (WARN_OUTLIER_*) y arma JSON + Markdown (con fallback offline).",
            en: "Filters nulls, ERR_TYPE and amounts ≤ 0 for IQR/Z-Score (WARN_OUTLIER_*) and builds JSON + Markdown (with offline fallback).",
          },
        },
      ],
    },
    {
      titulo: { es: "Garantías y comportamiento", en: "Guarantees and behavior" },
      puntos: [
        {
          es: "Offline-first y stateless: sin base de datos, ORM ni colas; CSV y JSON corren sin red.",
          en: "Offline-first and stateless: no database, ORM or queues; CSV and JSON run with no network.",
        },
        {
          es: "Triple integridad SHA-256: archivo crudo, ruleset canónico y payload normalizado (compartido entre CSV y JSON equivalentes).",
          en: "Triple SHA-256 integrity: raw file, canonical ruleset and normalized payload (shared across equivalent CSV and JSON).",
        },
        {
          es: "Degradación explícita: PDF/imagen sin GEMINI_API_KEY devuelven 422 controlado y el Markdown cae a plantilla determinista.",
          en: "Explicit degradation: PDF/images without GEMINI_API_KEY return a controlled 422 and Markdown falls back to a deterministic template.",
        },
        {
          es: "Suite de pruebas con pytest cubriendo hashes, reglas, aislamiento estadístico, fallbacks y casos límite.",
          en: "pytest suite covering hashes, rules, statistical isolation, fallbacks and edge cases.",
        },
      ],
    },
    {
      titulo: { es: "Decisiones técnicas", en: "Technical decisions" },
      autoria: "mio",
      decisiones: [
        {
          titulo: { es: "Ruleset recargable sin reiniciar", en: "Reloadable ruleset without restart" },
          detalle: {
            es: "RULES_PATH se relee por petición (y ./rules va montado en Docker), permitiendo ajustar umbrales y severidades con trazabilidad por hash.",
            en: "RULES_PATH is reread per request (with ./rules mounted in Docker), allowing threshold and severity edits with hash traceability.",
          },
        },
        {
          titulo: { es: "IA acotada y nunca decisoria", en: "Bounded, non-decisive AI" },
          detalle: {
            es: "Gemini solo participa en extracción multimodal opcional o redacción del Markdown a partir del JSON ya calculado.",
            en: "Gemini only participates in optional multimodal extraction or Markdown drafting from the already-computed JSON.",
          },
        },
        {
          titulo: { es: "Aislamiento estadístico", en: "Statistical isolation" },
          detalle: {
            es: "Los registros con tipos inválidos o montos no positivos no contaminan IQR ni Z-Score.",
            en: "Records with invalid types or non-positive amounts do not pollute IQR or Z-Score calculations.",
          },
        },
      ],
    },
  ],
  aprendizajes: [
    {
      es: "Diseñar contratos de error uniformes (415, 422, 500, 502) y fallbacks verificables evita fallos silenciosos en pipelines con IA.",
      en: "Designing uniform error contracts (415, 422, 500, 502) and verifiable fallbacks prevents silent failures in AI-assisted pipelines.",
    },
    {
      es: "Normalizar la serialización antes de hashear reglas y payloads garantiza reproducibilidad real entre formatos.",
      en: "Normalizing serialization before hashing rules and payloads ensures real reproducibility across formats.",
    },
  ],
};
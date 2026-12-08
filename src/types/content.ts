/** `src` = carpeta + nombre SIN extensión (ej. "projects/panalogix/dashboard").
 *  Se busca el archivo con cualquier extensión (png, jpg, jpeg, webp, avif, gif, svg).
 *  Si no existe, la imagen se omite sin romper nada. */
export type Img = { src: string; alt: string; caption?: string };

export type FlowStep = { titulo: string; detalle?: string };

export type HeroVisual = {
  imagenes?: Img[];
  flujo?: { titulo: string; pasos: FlowStep[] };
};

/** Bloque numerado p.01, p.02... del detalle. Todo salvo `titulo` es opcional. */
export type Block = {
  titulo: string;
  /** "mio" = mi contribución · "equipo" = trabajo del equipo. Muestra una etiqueta. */
  autoria?: "mio" | "equipo";
  texto?: string[];
  pasos?: { titulo: string; detalle: string }[];
  puntos?: string[];
  decisiones?: { titulo: string; detalle: string }[];
  imagenes?: Img[];
};

export type Project = {
  slug: string;
  nombre: string;
  resumen: string;
  /** Imágenes de la tarjeta del Home (1 a 3). */
  showcase?: Img[];
  heroVisual?: HeroVisual;
  repo?: string;
  meta: { label: string; value: string }[];
  miStack: string[];
  stackCompleto?: string[];
  bloques: Block[];
  aprendizajes?: string[];
};

export type OtherProject = { nombre: string; descripcion: string; stack: string[]; repo?: string };
export type SkillGroup = { categoria: string; items: string[] };
export type Checkpoint = { fecha: string; titulo: string; descripcion?: string; actual?: boolean };
export type NavAction = { id: string; label: string; href?: string };

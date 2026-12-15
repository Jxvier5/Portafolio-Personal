/** Texto bilingüe: se escribe una sola vez con ambos idiomas, uno junto al otro. */
export type L = { readonly es: string; readonly en: string };
/** Texto traducible: un string (igual en ambos idiomas, p. ej. nombres propios) o un par { es, en }. */
export type Tx = string | L;

/** `src` = carpeta + nombre SIN extensión (ej. "projects/panalogix/dashboard").
 *  Se busca el archivo con cualquier extensión (png, jpg, jpeg, webp, avif, gif, svg).
 *  Si no existe, la imagen se omite sin romper nada. */
export type Img = { src: string; alt: Tx; caption?: Tx };

export type FlowStep = { titulo: Tx; detalle?: Tx };

export type HeroVisual = {
  imagenes?: Img[];
  flujo?: { titulo: Tx; pasos: FlowStep[] };
};

/** Bloque numerado p.01, p.02... del detalle. Todo salvo `titulo` es opcional. */
export type Block = {
  titulo: Tx;
  /** "mio" = mi contribución · "equipo" = trabajo del equipo. Muestra una etiqueta. */
  autoria?: "mio" | "equipo";
  texto?: Tx[];
  pasos?: { titulo: Tx; detalle: Tx }[];
  puntos?: Tx[];
  decisiones?: { titulo: Tx; detalle: Tx }[];
  imagenes?: Img[];
};

export type Project = {
  slug: string;
  nombre: Tx;
  resumen: Tx;
  /** Imágenes de la tarjeta del Home (1 a 3). */
  showcase?: Img[];
  heroVisual?: HeroVisual;
  repo?: string;
  meta: { label: Tx; value: Tx }[];
  miStack: Tx[];
  stackCompleto?: Tx[];
  bloques: Block[];
  aprendizajes?: Tx[];
};

export type OtherProject = { nombre: Tx; descripcion: Tx; stack: Tx[]; repo?: string };
export type SkillGroup = { categoria: Tx; items: Tx[] };
export type Checkpoint = { fecha: Tx; titulo: Tx; descripcion?: Tx; actual?: boolean };

/** Controles del extremo derecho del Navbar. */
/** Enlace del Navbar y del dock móvil. `icon` = contenido interno del SVG (viewBox 24, trazo). */
export type NavLink = { id: string; label: Tx; icon: string };

/** Controles del extremo derecho del Navbar. `menu` = botón hamburguesa (solo visible en móvil). */
export type NavAction = { id: "lang" | "theme" | "menu" };
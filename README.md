# Portafolio · Javier Reyes

Sitio estático hecho con **Astro + TypeScript** y CSS puro.

**Sitio Desplegado:** [javier-reyes.vercel.app](https://javier-reyes.vercel.app)

## Correrlo en local

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera el sitio estático en /dist
npm run preview    # sirve /dist para probarlo
npm run check      # revisa slugs e imágenes de cada proyecto
```

Para GitHub Pages bajo `/nombre-repo`: `BASE_PATH=/nombre-repo npm run build`. En local se deja vacío.

## Qué archivo editar para cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| Colores, degradado, sombras, bordes, radios, tipografías (Instrument Serif + Bricolage Grotesque + JetBrains Mono), movimiento y tema claro / oscuro | `src/styles/tokens.css` |
| Cómo se ven los componentes (capa visual: superficies, hover, transiciones) | `src/styles/theme.css` |
| Layout, tamaños y espaciados de componentes (incluidos los controles del Navbar) | `src/styles/components.css` |
| Nombre, rol, correo, LinkedIn, GitHub, año, "hecho con" | `src/data/site.ts` |
| Frase del Hero, Sobre mí, "Cómo trabajo", tarjeta del Hero, intro de Habilidades, Contacto | `src/data/profile.ts` |
| Etiquetas de botones, títulos de sección y textos de interfaz (ES y EN) | `src/data/i18n/ui.ts` |
| Enlaces del Navbar y del movil (etiqueta + ícono) controles de la derecha (idioma, tema) | `src/data/nav.ts` |
| Claves de almacenamiento, idioma y tema por defecto, color de la barra del navegador | `src/lib/prefs.ts` |
| Orden de proyectos (agregar, quitar, reordenar) | `src/data/projects/index.ts` |
| Contenido de un proyecto | `src/data/projects/<slug>.ts` |
| Otros proyectos (2.1) | `src/data/other-projects.ts` |
| Habilidades | `src/data/skills.ts` |
| Trayectoria (`actual: true` destaca el checkpoint) | `src/data/timeline.ts` |
| Logo y favicon | `public/logo.png`, `public/favicon.png`, `public/favicon.ico`, `public/apple-touch-icon.png` |

## Textos en español e inglés

Todo texto visible se escribe con **ambos idiomas, uno junto al otro**, en el mismo archivo donde vive:

```ts
titulo: { es: "Sobre mí", en: "About me" }
```

- Un texto que es igual en los dos idiomas (nombres propios, tecnologías) se escribe como un string normal: `"React"`.
- Aplica a títulos, descripciones, listas, `meta`, `alt` y `caption` de imágenes, y a los textos de interfaz de `src/data/i18n/ui.ts`.
- El sitio emite los dos idiomas en el HTML y muestra el activo con CSS (`html[data-lang]`), por eso cambiar de idioma es instantáneo y no hay parpadeo.
- Los atributos (`alt`, `aria-label`, `<title>`, meta description) se actualizan con un script mínimo (`src/scripts/prefs.ts`).
- Para añadir un tercer idioma hay que ampliar el tipo `L` (`src/types/content.ts`) y `PREFS.langs` (`src/lib/prefs.ts`).

## Imágenes de proyectos (cualquier formato)

Cada proyecto usa solo su carpeta `public/projects/<slug>/`. Se aceptan `.png .jpg .jpeg .webp .avif .gif .svg`.

- En los datos se referencia el archivo **sin extensión** (``src: `${dir}/dashboard` ``): da igual si es `.png` o `.jpeg`.
- `showcase` = imágenes de la tarjeta del Home; `heroVisual.imagenes` = primera vista del detalle; `bloques[].imagenes` = dentro de cada bloque (con `caption`).
- **Galería automática:** cualquier imagen que pongas en la carpeta y no esté referenciada aparece sola en un bloque "Más capturas". Así basta con soltar archivos.
- Si un archivo no existe, esa imagen se omite sin errores.
- `npm run check` lista qué imágenes faltan o sobran.

## Agregar un proyecto

1. Copia `src/data/projects/panalogix.ts` a `<nuevo-slug>.ts` y edítalo (textos en `{ es, en }`).
2. Añádelo al arreglo de `src/data/projects/index.ts`.
3. Crea `public/projects/<nuevo-slug>/` y suelta ahí las imágenes.
4. La ruta `/proyectos/<nuevo-slug>` se genera sola.

## Campos opcionales

`repo`, `showcase`, `heroVisual`, `stackCompleto`, `aprendizajes`, `autoria`, `texto`, `pasos`, `puntos`, `decisiones` e `imagenes` son opcionales: si están vacíos se omite ese bloque. `autoria: "mio" | "equipo"` muestra la etiqueta que separa tu contribución del trabajo del equipo.

## Idioma y tema

- **Controles:** el botón de idioma (globo + `ES` / `EN`), el interruptor de tema y, solo en móvil, el botón de menú están en el extremo derecho del Navbar. Se declaran en `navActions` (`src/data/nav.ts`) y se dibujan con `LangToggle.astro`, `ThemeToggle.astro` y `MenuToggle.astro`. La etiqueta accesible del botón de menú y del dock está en `src/data/i18n/ui.ts`.
- **Persistencia:** la elección se guarda en `localStorage` (`theme` y `lang`) y se aplica con un script mínimo en el `<head>` (`src/layouts/Base.astro`) antes del primer pintado. Por defecto: tema claro e idioma español.
- **Tema oscuro:** todo el color, las sombras y los bordes salen de variables en `tokens.css`. El bloque `:root[data-theme="dark"]` (grafito cálido) redefine las mismas variables; ningún componente lleva colores propios.
- **Navbar:** es un `popover="manual"`, así el navegador lo dibuja en su capa superior: siempre fijo y por encima del contenido. Sin soporte de popover funciona igual como barra fija.
- **Menú móvil (≤ 760 px):** el Navbar queda en una sola fila (logo + idioma + tema + hamburguesa) y los enlaces pasan a un dock flotante inferior que se abre y cierra con el botón, al tocar un enlace o con `Esc`. Los enlaces y sus íconos salen de `navLinks` (`src/data/nav.ts`); el comportamiento y el enlace activo están en `src/scripts/dock.ts`; el layout en `components.css` (`.dock`, `.menu-toggle`), la apariencia en `theme.css` y la separación del borde en `--dock-offset` (`tokens.css`).

## Capas de estilo y rendimiento

- `tokens.css` (variables) → `base.css` (reset) → `components.css` (layout) → `theme.css` (apariencia). Para retocar el look casi siempre basta `tokens.css` y `theme.css`.
- Ligero por diseño: sin `backdrop-filter`, sin desenfoques animados, sin grano a pantalla completa y con el fondo de auroras **estático**. Las animaciones usan solo `transform`/`opacity`/`color`.
- `prefers-reduced-motion`: se anulan animaciones y desplazamientos (los tokens de duración pasan a ~0).
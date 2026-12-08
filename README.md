# Portafolio · Javier Reyes

Sitio estático hecho con **Astro + TypeScript** y CSS puro.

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
| Colores, degradado, sombras, bordes, radios, tipografías (Instrument Serif + Bricolage Grotesque + JetBrains Mono), movimiento y modo oscuro | `src/styles/tokens.css` |
| Cómo se ven los componentes (capa visual: superficies, hover, transiciones) | `src/styles/theme.css` |
| Layout, tamaños y espaciados de componentes | `src/styles/components.css` |
| Nombre, rol, correo, LinkedIn, GitHub, año, "hecho con" | `src/content/site.ts` |
| Frase del Hero, Sobre mí, tarjeta del Hero, intro de Habilidades, Contacto | `src/content/profile.ts` |
| Etiquetas de botones y títulos de sección | `src/content/i18n/es.ts` |
| Enlaces del Navbar / botones extra (tema, idioma) | `src/content/nav.ts` |
| Orden de proyectos (agregar, quitar, reordenar) | `src/content/projects/index.ts` |
| Contenido de un proyecto | `src/content/projects/<slug>.ts` |
| Otros proyectos (2.1) | `src/content/other-projects.ts` |
| Habilidades | `src/content/skills.ts` |
| Trayectoria (`actual: true` destaca el checkpoint) | `src/content/timeline.ts` |
| Logo y favicon | `public/logo.png`, `public/favicon.png`, `public/favicon.ico`, `public/apple-touch-icon.png` |

## Imágenes de proyectos (cualquier formato)

Cada proyecto usa solo su carpeta `public/projects/<slug>/`. Se aceptan `.png .jpg .jpeg .webp .avif .gif .svg`.

- En los datos se referencia el archivo **sin extensión** (`src: `${dir}/dashboard``): da igual si es `.png` o `.jpeg`.
- `showcase` = imágenes de la tarjeta del Home; `heroVisual.imagenes` = primera vista del detalle; `bloques[].imagenes` = dentro de cada bloque (con `caption`).
- **Galería automática:** cualquier imagen que pongas en la carpeta y no esté referenciada aparece sola en un bloque "Más capturas". Así basta con soltar archivos.
- Si un archivo no existe, esa imagen se omite sin errores.
- `npm run check` lista qué imágenes faltan o sobran.

## Agregar un proyecto

1. Copia `src/content/projects/panalogix.ts` a `<nuevo-slug>.ts` y edítalo.
2. Añádelo al arreglo de `src/content/projects/index.ts`.
3. Crea `public/projects/<nuevo-slug>/` y suelta ahí las imágenes.
4. La ruta `/proyectos/<nuevo-slug>` se genera sola.

## Campos opcionales

`repo`, `showcase`, `heroVisual`, `stackCompleto`, `aprendizajes`, `autoria`, `texto`, `pasos`, `puntos`, `decisiones` e `imagenes` son opcionales: si están vacíos se omite ese bloque. `autoria: "mio" | "equipo"` muestra la etiqueta que separa tu contribución del trabajo del equipo.

## Preparado para el futuro

- **Modo oscuro:** todo el color, las sombras y los bordes salen de variables en `tokens.css`, y ya hay un bloque `:root[data-theme="dark"]` (grafito cálido). Para activarlo basta con `document.documentElement.dataset.theme = "dark"` desde un botón en el Navbar (`src/content/nav.ts`).
- **Navbar:** flex responsivo con un slot `navActions` para añadir botones sin desbordar.
- **Idiomas:** textos en `src/content/i18n/es.ts`; crea `en.ts` con la misma forma y elígelo en `src/lib/i18n.ts`.

## Capas de estilo y rendimiento

- `tokens.css` (variables) → `base.css` (reset) → `components.css` (layout) → `theme.css` (apariencia). Para retocar el look casi siempre basta `tokens.css` y `theme.css`.
- Ligero por diseño: sin `backdrop-filter`, sin desenfoques animados, sin grano a pantalla completa y con el fondo de auroras **estático**. Las animaciones usan solo `transform`/`opacity`/`color`.
- `prefers-reduced-motion`: se anulan animaciones y desplazamientos (los tokens de duración pasan a ~0).

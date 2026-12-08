import type { Project } from "@/types/content";
import { panalogix } from "./panalogix";
import { incendiosIot } from "./incendios-iot";
import { tourInPanama } from "./tour-in-panama";

/** Orden = orden en pantalla. Agregar/quitar aquí crea o retira /proyectos/[slug]. */
export const projects: Project[] = [panalogix, incendiosIot, tourInPanama];

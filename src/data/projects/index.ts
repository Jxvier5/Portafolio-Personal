import type { Project } from "@/types/content";
import { panalogix } from "./panalogix";
import { incendiosIot } from "./incendios-iot";
import { tourInPanama } from "./tour-in-panama";
import { cafeAroma } from "./cafe-aroma";
import { canonia } from "./canonia";

/** Orden = orden en pantalla. Agregar/quitar aquí crea o retira /proyectos/[slug]. */
export const projects: Project[] = [panalogix, incendiosIot, canonia, cafeAroma, tourInPanama,];

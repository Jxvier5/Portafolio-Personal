import { projects } from "@/content/projects";
import type { Block, Project } from "@/types/content";
import { leftoverImages, resolveImgs, type RImg } from "./images";

export type RBlock = Omit<Block, "imagenes"> & { imagenes: RImg[] };
export type RProject = Omit<Project, "bloques" | "showcase" | "heroVisual"> & {
  showcase: RImg[];
  hero: { imagenes: RImg[]; flujo?: NonNullable<Project["heroVisual"]>["flujo"] } | undefined;
  bloques: RBlock[];
  galeria: RImg[];
  index: number;
};

function resolve(p: Project, index: number): RProject {
  const bloques = (p.bloques ?? []).map((b) => ({ ...b, imagenes: resolveImgs(b.imagenes) }));
  const showcase = resolveImgs(p.showcase).slice(0, 3);
  const heroImgs = resolveImgs(p.heroVisual?.imagenes).slice(0, 3);
  const flujo = p.heroVisual?.flujo?.pasos?.length ? p.heroVisual.flujo : undefined;

  const used = new Set<string>([...showcase, ...heroImgs, ...bloques.flatMap((b) => b.imagenes)].map((i) => i.file));
  const dir = `projects/${p.slug}`;
  return {
    ...p,
    index,
    showcase: showcase.length ? showcase : leftoverImages(dir, new Set()).slice(0, 1),
    hero: heroImgs.length || flujo ? { imagenes: heroImgs, flujo } : undefined,
    bloques,
    galeria: leftoverImages(dir, used),
  };
}

export const getProjects = () => projects.map(resolve);
export const getProject = (slug: string) => {
  const i = projects.findIndex((x) => x.slug === slug);
  return i >= 0 ? resolve(projects[i], i) : undefined;
};

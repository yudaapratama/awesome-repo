import { prisma } from "@/lib/prisma";
import { Project } from "@prisma/client";
import { safeJsonParse } from "@/lib/utils/json";

/**
 * Project domain object with parsed JSON fields.
 * techStack and gallery come as pre-parsed string arrays so that
 * callers never need to touch JSON.parse or try/catch.
 */
export interface ProjectWithParsed {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  alt: string;
  linkUrl: string;
  demoUrl: string;
  repoUrl: string;
  techStack: string[];
  gallery: string[];
  published: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

/** Deserialise a Prisma Project row into its domain counterpart. */
function toParsed(project: Project): ProjectWithParsed {
  return {
    ...project,
    techStack: safeJsonParse<string[]>(project.techStack, []),
    gallery: safeJsonParse<string[]>(project.gallery, []),
  };
}

/** All published projects ordered by sortOrder ascending. */
export async function getPublishedProjects(): Promise<ProjectWithParsed[]> {
  const projects = await prisma.project.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });
  return projects.map(toParsed);
}

/** Single published project by slug. Returns null when not found or unpublished. */
export async function getProjectBySlug(
  slug: string
): Promise<ProjectWithParsed | null> {
  const project = await prisma.project.findUnique({
    where: { slug, published: true },
  });
  return project ? toParsed(project) : null;
}

/** For the admin panel — fetch all projects regardless of status. */
export async function getAllProjects(): Promise<ProjectWithParsed[]> {
  const projects = await prisma.project.findMany({ orderBy: { sortOrder: "asc" } });
  return projects.map(toParsed);
}

/** Total project count (for dashboard stats). */
export async function getProjectCount(): Promise<number> {
  return prisma.project.count();
}

/** Most recently updated projects (for dashboard sidebar). */
export async function getRecentProjects(limit = 5): Promise<ProjectWithParsed[]> {
  const projects = await prisma.project.findMany({
    orderBy: { updatedAt: "desc" },
    take: limit,
  });
  return projects.map(toParsed);
}

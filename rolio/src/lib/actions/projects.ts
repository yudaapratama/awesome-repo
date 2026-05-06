"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProject(formData: FormData) {
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const description = formData.get("description") as string;
  const longDescription = formData.get("longDescription") as string;
  const imageUrl = formData.get("imageUrl") as string;
  const alt = formData.get("alt") as string;
  const linkUrl = formData.get("linkUrl") as string;
  const demoUrl = formData.get("demoUrl") as string;
  const repoUrl = formData.get("repoUrl") as string;
  const techStack = formData.get("techStack") as string;
  const gallery = formData.get("gallery") as string;
  const published = formData.get("published") === "on";

  const techStackArray = techStack
    ? techStack.split(",").map((s) => s.trim()).filter(Boolean)
    : [];
  const galleryArray = gallery
    ? gallery.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  await prisma.project.create({
    data: {
      title,
      slug,
      description,
      longDescription,
      imageUrl,
      alt,
      linkUrl,
      demoUrl,
      repoUrl,
      techStack: JSON.stringify(techStackArray),
      gallery: JSON.stringify(galleryArray),
      published,
    },
  });

  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function updateProject(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const description = formData.get("description") as string;
  const longDescription = formData.get("longDescription") as string;
  const imageUrl = formData.get("imageUrl") as string;
  const alt = formData.get("alt") as string;
  const linkUrl = formData.get("linkUrl") as string;
  const demoUrl = formData.get("demoUrl") as string;
  const repoUrl = formData.get("repoUrl") as string;
  const techStack = formData.get("techStack") as string;
  const gallery = formData.get("gallery") as string;
  const published = formData.get("published") === "on";

  const techStackArray = techStack
    ? techStack.split(",").map((s) => s.trim()).filter(Boolean)
    : [];
  const galleryArray = gallery
    ? gallery.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  await prisma.project.update({
    where: { id },
    data: {
      title,
      slug,
      description,
      longDescription,
      imageUrl,
      alt,
      linkUrl,
      demoUrl,
      repoUrl,
      techStack: JSON.stringify(techStackArray),
      gallery: JSON.stringify(galleryArray),
      published,
    },
  });

  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function deleteProject(id: string) {
  await prisma.project.delete({ where: { id } });
  revalidatePath("/admin/projects");
}

export async function toggleProjectPublished(id: string, current: boolean) {
  await prisma.project.update({
    where: { id },
    data: { published: !current },
  });
  revalidatePath("/admin/projects");
}

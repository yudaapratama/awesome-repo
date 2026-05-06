"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const coverImage = formData.get("coverImage") as string;
  const tags = formData.get("tags") as string;
  const publishedAt = formData.get("publishedAt") as string;
  const published = formData.get("published") === "on";

  const tagsArray = tags
    ? tags.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  await prisma.post.create({
    data: {
      title,
      slug,
      excerpt,
      content,
      coverImage,
      tags: JSON.stringify(tagsArray),
      publishedAt: publishedAt ? new Date(publishedAt) : new Date(),
      published,
    },
  });

  revalidatePath("/admin/posts");
  redirect("/admin/posts");
}

export async function updatePost(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const coverImage = formData.get("coverImage") as string;
  const tags = formData.get("tags") as string;
  const publishedAt = formData.get("publishedAt") as string;
  const published = formData.get("published") === "on";

  const tagsArray = tags
    ? tags.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  await prisma.post.update({
    where: { id },
    data: {
      title,
      slug,
      excerpt,
      content,
      coverImage,
      tags: JSON.stringify(tagsArray),
      publishedAt: publishedAt ? new Date(publishedAt) : undefined,
      published,
    },
  });

  revalidatePath("/admin/posts");
  redirect("/admin/posts");
}

export async function deletePost(id: string) {
  await prisma.post.delete({ where: { id } });
  revalidatePath("/admin/posts");
}

export async function togglePostPublished(id: string, current: boolean) {
  await prisma.post.update({
    where: { id },
    data: { published: !current },
  });
  revalidatePath("/admin/posts");
}

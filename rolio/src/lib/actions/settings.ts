"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function deleteMedia(id: string) {
  await prisma.media.delete({ where: { id } });
  revalidatePath("/admin/media");
}

export async function saveSettings(formData: FormData) {
  const name = formData.get("name") as string;
  const title = formData.get("title") as string;
  const tagline = formData.get("tagline") as string;
  const bio = formData.get("bio") as string;
  const avatarUrl = formData.get("avatarUrl") as string;
  const accentColor = formData.get("accentColor") as string;
  const contactEmail = formData.get("contactEmail") as string;
  const footerText = formData.get("footerText") as string;
  const projectsIntro = formData.get("projectsIntro") as string;
  const socialLinks = formData.get("socialLinks") as string;

  // Validate socialLinks as JSON
  let socialLinksParsed = "[]";
  try {
    if (socialLinks) {
      JSON.parse(socialLinks);
      socialLinksParsed = socialLinks;
    }
  } catch {
    socialLinksParsed = "[]";
  }

  await prisma.siteConfig.upsert({
    where: { id: "default" },
    update: {
      name,
      title,
      tagline,
      bio,
      avatarUrl,
      accentColor,
      contactEmail,
      footerText,
      projectsIntro,
      socialLinks: socialLinksParsed,
    },
    create: {
      id: "default",
      name,
      title,
      tagline,
      bio,
      avatarUrl,
      accentColor,
      contactEmail,
      footerText,
      projectsIntro,
      socialLinks: socialLinksParsed,
    },
  });

  revalidatePath("/admin/settings");
  redirect("/admin/settings");
}

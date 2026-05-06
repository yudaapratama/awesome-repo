import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getPublishedProjects } from "@/lib/data/projects";
import { getPublishedPosts } from "@/lib/data/posts";

export const dynamic = "force-dynamic";

export async function GET() {
  const config = await prisma.siteConfig.findUnique({ where: { id: "default" } });
  if (!config) {
    return NextResponse.json({ name: "Portfolio", projects: [], posts: [] });
  }

  const [projects, posts] = await Promise.all([
    getPublishedProjects(),
    getPublishedPosts(),
  ]);

  return NextResponse.json({
    name: config.name,
    title: config.title,
    tagline: config.tagline,
    bio: config.bio,
    avatar_url: config.avatarUrl,
    accent_color: config.accentColor,
    contact_email: config.contactEmail,
    footer_text: config.footerText,
    projects_intro: config.projectsIntro,
    social_links: config.socialLinks ? JSON.parse(config.socialLinks) : [],
    projects: projects.map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      description: p.description,
      imageUrl: p.imageUrl,
      alt: p.alt,
      linkUrl: p.linkUrl,
      demoUrl: p.demoUrl,
      repoUrl: p.repoUrl,
      tech_stack: p.techStack,
      gallery: p.gallery,
    })),
    posts: posts.map((p) => ({
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      coverImage: p.coverImage,
      tags: p.tags,
      published_at: p.publishedAt,
    })),
  });
}

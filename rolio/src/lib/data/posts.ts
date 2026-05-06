import { prisma } from "@/lib/prisma";
import { Post } from "@prisma/client";
import { safeJsonParse } from "@/lib/utils/json";

/**
 * Post domain object with tags pre-parsed.
 * Callers get a clean object without any JSON-parsing concerns.
 */
export interface PostWithParsed {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string[];
  published: boolean;
  publishedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

/** Deserialise a Prisma Post row — tags is stored as a JSON string. */
function toParsed(post: Post): PostWithParsed {
  return {
    ...post,
    tags: safeJsonParse<string[]>(post.tags, []),
  };
}

/** Published posts, most recent first. */
export async function getPublishedPosts(): Promise<PostWithParsed[]> {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return posts.map(toParsed);
}

/** Single published post by slug. */
export async function getPostBySlug(
  slug: string
): Promise<PostWithParsed | null> {
  const post = await prisma.post.findUnique({
    where: { slug, published: true },
  });
  return post ? toParsed(post) : null;
}

/** Fetch all posts (for admin). */
export async function getAllPosts(): Promise<PostWithParsed[]> {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
  });
  return posts.map(toParsed);
}

/** Total post count (for dashboard stats). */
export async function getPostCount(): Promise<number> {
  return prisma.post.count();
}

/** Most recently updated posts (for dashboard sidebar). */
export async function getRecentPosts(limit = 5): Promise<PostWithParsed[]> {
  const posts = await prisma.post.findMany({
    orderBy: { updatedAt: "desc" },
    take: limit,
  });
  return posts.map(toParsed);
}

/** Extract all unique tags from published posts. */
export async function getAllTags(): Promise<string[]> {
  const posts = await prisma.post.findMany({
    where: { published: true },
    select: { tags: true },
  });
  const tagSet = new Set<string>();
  for (const post of posts) {
    const parsed = safeJsonParse<string[]>(post.tags, []);
    for (const tag of parsed) tagSet.add(tag);
  }
  return Array.from(tagSet).sort();
}

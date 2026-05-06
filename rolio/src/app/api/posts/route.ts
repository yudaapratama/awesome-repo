import { NextRequest, NextResponse } from "next/server";
import { getPublishedPosts, getPostBySlug } from "@/lib/data/posts";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  if (slug) {
    const post = await getPostBySlug(slug);
    if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(post);
  }

  const tag = searchParams.get("tag");
  const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
  const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "20")));

  const allPosts = await getPublishedPosts();

  if (tag) {
    const filtered = allPosts.filter((p) => p.tags.includes(tag));
    const total = filtered.length;
    const paginated = filtered.slice((page - 1) * limit, page * limit);
    return NextResponse.json({
      posts: paginated,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  }

  const total = allPosts.length;
  const paginated = allPosts.slice((page - 1) * limit, page * limit);

  return NextResponse.json({
    posts: paginated,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  });
}

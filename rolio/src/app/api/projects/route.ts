import { NextRequest, NextResponse } from "next/server";
import { getPublishedProjects, getProjectBySlug } from "@/lib/data/projects";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  if (slug) {
    const project = await getProjectBySlug(slug);
    if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(project);
  }

  const projects = await getPublishedProjects();
  return NextResponse.json(projects);
}

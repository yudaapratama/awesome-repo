import { NextResponse } from "next/server";
import { getAllTags } from "@/lib/data/posts";

export async function GET() {
  const tags = await getAllTags();
  return NextResponse.json(tags);
}

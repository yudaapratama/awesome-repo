import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const media = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(media);
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  // Store file info in database
  // In production, upload to Vercel Blob using @vercel/blob
  // For now, save as a data URL (dev mode)
  const buffer = Buffer.from(await file.arrayBuffer());
  const base64 = buffer.toString("base64");
  const dataUrl = `data:${file.type};base64,${base64}`;

  const media = await prisma.media.create({
    data: {
      url: dataUrl,
      filename: file.name,
      mimeType: file.type,
      size: file.size,
    },
  });

  return NextResponse.json(media, { status: 201 });
}

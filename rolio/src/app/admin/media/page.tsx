import { prisma } from "@/lib/prisma";
import { MediaGrid } from "./media-grid";
import { UploadForm } from "./upload-form";

export const dynamic = "force-dynamic";

export default async function MediaPage() {
  const mediaItems = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Media</h1>
        <p className="text-muted-foreground">Upload and manage images</p>
      </div>

      <UploadForm />

      <MediaGrid items={mediaItems} />
    </div>
  );
}

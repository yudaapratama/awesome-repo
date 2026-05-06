import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { PostForm } from "./post-form";

export const dynamic = "force-dynamic";

export default async function PostEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let post = null;
  let isNew = id === "new";

  if (!isNew) {
    post = await prisma.post.findUnique({ where: { id } });
    if (!post) notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          {isNew ? "New Post" : "Edit Post"}
        </h1>
        <p className="text-muted-foreground">
          {isNew
            ? "Write a new blog post"
            : `Editing: ${post?.title}`}
        </p>
      </div>
      <PostForm post={post} />
    </div>
  );
}

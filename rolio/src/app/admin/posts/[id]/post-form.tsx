"use client";

import { useActionState } from "react";
import { createPost, updatePost } from "@/lib/actions/posts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type PostData = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string;
  published: boolean;
  publishedAt: Date;
} | null;

export function PostForm({ post }: { post: PostData }) {
  const router = useRouter();
  const isNew = !post;

  const tagsValue = post?.tags ? JSON.parse(post.tags).join(", ") : "";
  const publishedAtValue = post?.publishedAt
    ? new Date(post.publishedAt).toISOString().split("T")[0]
    : new Date().toISOString().split("T")[0];

  const [, formAction, pending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      if (isNew) {
        await createPost(formData);
      } else {
        await updatePost(post!.id, formData);
      }
      toast.success(isNew ? "Post created" : "Post updated");
      router.push("/admin/posts");
    },
    null
  );

  return (
    <form action={formAction} className="space-y-8 max-w-2xl">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            name="title"
            defaultValue={post?.title ?? ""}
            required
            placeholder="My Blog Post"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="slug">Slug *</Label>
          <Input
            id="slug"
            name="slug"
            defaultValue={post?.slug ?? ""}
            required
            placeholder="my-blog-post"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="excerpt">Excerpt</Label>
        <Textarea
          id="excerpt"
          name="excerpt"
          defaultValue={post?.excerpt ?? ""}
          rows={3}
          placeholder="Brief summary of the post..."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Content</Label>
        <Textarea
          id="content"
          name="content"
          defaultValue={post?.content ?? ""}
          rows={12}
          placeholder="Write your post content here..."
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="coverImage">Cover Image URL</Label>
          <Input
            id="coverImage"
            name="coverImage"
            defaultValue={post?.coverImage ?? ""}
            placeholder="https://example.com/cover.jpg"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="publishedAt">Published Date</Label>
          <Input
            id="publishedAt"
            name="publishedAt"
            type="date"
            defaultValue={publishedAtValue}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tags">Tags</Label>
        <Input
          id="tags"
          name="tags"
          defaultValue={tagsValue}
          placeholder="nextjs, react, tutorial"
        />
        <p className="text-xs text-muted-foreground">
          Comma-separated list of tags
        </p>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="published"
          name="published"
          defaultChecked={post?.published ?? false}
          className="size-4 rounded border-gray-300"
        />
        <Label htmlFor="published">Published</Label>
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : isNew ? "Create Post" : "Update Post"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/posts")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

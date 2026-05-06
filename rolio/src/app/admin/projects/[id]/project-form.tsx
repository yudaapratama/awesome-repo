"use client";

import { useActionState } from "react";
import { createProject, updateProject } from "@/lib/actions/projects";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

type ProjectData = {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  alt: string;
  linkUrl: string;
  demoUrl: string;
  repoUrl: string;
  techStack: string;
  gallery: string;
  published: boolean;
} | null;

export function ProjectForm({ project }: { project: ProjectData }) {
  const router = useRouter();
  const isNew = !project;

  const techStackValue = project?.techStack
    ? JSON.parse(project.techStack).join(", ")
    : "";
  const galleryValue = project?.gallery
    ? JSON.parse(project.gallery).join(", ")
    : "";

  const [state, formAction, pending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      if (isNew) {
        await createProject(formData);
      } else {
        await updateProject(project.id, formData);
      }
      toast.success(isNew ? "Project created" : "Project updated");
      router.push("/admin/projects");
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
            defaultValue={project?.title ?? ""}
            required
            placeholder="My Awesome Project"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="slug">Slug *</Label>
          <Input
            id="slug"
            name="slug"
            defaultValue={project?.slug ?? ""}
            required
            placeholder="my-awesome-project"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={project?.description ?? ""}
          rows={3}
          placeholder="Brief project description..."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="longDescription">Long Description</Label>
        <Textarea
          id="longDescription"
          name="longDescription"
          defaultValue={project?.longDescription ?? ""}
          rows={6}
          placeholder="Detailed project description..."
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="imageUrl">Image URL</Label>
          <Input
            id="imageUrl"
            name="imageUrl"
            defaultValue={project?.imageUrl ?? ""}
            placeholder="https://example.com/image.jpg"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="alt">Image Alt Text</Label>
          <Input
            id="alt"
            name="alt"
            defaultValue={project?.alt ?? ""}
            placeholder="Screenshot of project"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="linkUrl">Link URL</Label>
          <Input
            id="linkUrl"
            name="linkUrl"
            defaultValue={project?.linkUrl ?? ""}
            placeholder="https://example.com"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="demoUrl">Demo URL</Label>
          <Input
            id="demoUrl"
            name="demoUrl"
            defaultValue={project?.demoUrl ?? ""}
            placeholder="https://demo.example.com"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="repoUrl">Repo URL</Label>
          <Input
            id="repoUrl"
            name="repoUrl"
            defaultValue={project?.repoUrl ?? ""}
            placeholder="https://github.com/..."
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="techStack">Tech Stack</Label>
        <Input
          id="techStack"
          name="techStack"
          defaultValue={techStackValue}
          placeholder="React, Node.js, PostgreSQL"
        />
        <p className="text-xs text-muted-foreground">
          Comma-separated list of technologies
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="gallery">Gallery</Label>
        <Input
          id="gallery"
          name="gallery"
          defaultValue={galleryValue}
          placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg"
        />
        <p className="text-xs text-muted-foreground">
          Comma-separated image URLs
        </p>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="published"
          name="published"
          defaultChecked={project?.published ?? false}
          className="size-4 rounded border-gray-300"
        />
        <Label htmlFor="published">Published</Label>
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : isNew ? "Create Project" : "Update Project"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/projects")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

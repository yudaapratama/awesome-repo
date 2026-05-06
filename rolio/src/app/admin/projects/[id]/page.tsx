import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { ProjectForm } from "./project-form";

export const dynamic = "force-dynamic";

export default async function ProjectEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let project = null;
  let isNew = id === "new";

  if (!isNew) {
    project = await prisma.project.findUnique({ where: { id } });
    if (!project) notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          {isNew ? "New Project" : "Edit Project"}
        </h1>
        <p className="text-muted-foreground">
          {isNew
            ? "Create a new project for your portfolio"
            : `Editing: ${project?.title}`}
        </p>
      </div>
      <ProjectForm project={project} />
    </div>
  );
}

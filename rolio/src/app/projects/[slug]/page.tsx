import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Globe, GitBranch } from "lucide-react";
import { getProjectBySlug } from "@/lib/data/projects";

export const dynamic = "force-dynamic";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <>
      {/* Back link */}
      <section className="px-4 pt-28 sm:px-6 sm:pt-32">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
            Back to Projects
          </Link>
        </div>
      </section>

      {/* Hero */}
      <section className="px-4 pt-8 pb-12 sm:px-6 sm:pb-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          {/* Meta */}
          <div className="mt-8 flex flex-wrap gap-4">
            {project.linkUrl && (
              <a
                href={project.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-accent"
              >
                Visit Site
                <Globe className="size-4" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Source Code
                <GitBranch className="size-4" />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Live Demo
                <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="mx-auto max-w-5xl">
          <div className="overflow-hidden rounded-2xl bg-muted">
            {project.imageUrl ? (
              <img
                src={project.imageUrl}
                alt={project.alt || project.title}
                className="aspect-video w-full object-cover"
              />
            ) : (
              <div className="aspect-video w-full bg-gradient-to-br from-accent/10 to-muted" />
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      {project.longDescription && (
        <section className="px-4 pb-24 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <div className="prose max-w-none">
              <p>{project.longDescription}</p>
            </div>
          </div>
        </section>
      )}

      {/* Tech Stack */}
      {project.techStack.length > 0 && (
        <section className="border-t border-border/40 px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-4xl">
            <p className="mb-4 text-sm font-medium tracking-widest uppercase text-muted-foreground">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border px-4 py-1.5 text-sm text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      {project.gallery.length > 0 && (
        <section className="border-t border-border/40 px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <p className="mb-6 text-sm font-medium tracking-widest uppercase text-muted-foreground">
              Gallery
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {project.gallery.map((url, i) => (
                <div key={i} className="overflow-hidden rounded-xl bg-muted">
                  <img
                    src={url}
                    alt={`${project.title} screenshot ${i + 1}`}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

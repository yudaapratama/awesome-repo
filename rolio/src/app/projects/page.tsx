import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPublishedProjects } from "@/lib/data/projects";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Projects",
};

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <>
      {/* Header */}
      <section className="px-4 pt-32 pb-12 sm:px-6 sm:pt-40">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-medium tracking-widest uppercase text-accent">
            Portfolio
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Projects
          </h1>
          <p className="mt-4 max-w-lg text-lg text-muted-foreground">
            A curated selection of design and development work.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-5xl">
          {projects.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-16 text-center">
              <p className="text-muted-foreground">No projects published yet.</p>
            </div>
          ) : (
            <div className="space-y-16 sm:space-y-24">
              {projects.map((project, i) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group block"
                >
                  <article className="grid gap-6 sm:grid-cols-2 sm:gap-12">
                    <div
                      className={`overflow-hidden rounded-xl bg-muted ${
                        i % 2 === 1 ? "sm:order-2" : ""
                      }`}
                    >
                      <div className="aspect-[4/3] w-full bg-gradient-to-br from-accent/10 to-muted" />
                    </div>
                    <div
                      className={`flex flex-col justify-center ${
                        i % 2 === 1 ? "sm:order-1" : ""
                      }`}
                    >
                      <p className="mb-2 text-sm text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h2 className="text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-3xl">
                        {project.title}
                      </h2>
                      <p className="mt-3 leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>
                      {project.techStack.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.techStack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                        View Project
                        <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

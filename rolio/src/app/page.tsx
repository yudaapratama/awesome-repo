import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { getPublishedProjects } from "@/lib/data/projects";

const projectsIntro = "A curated selection of design and development work.";
const tagline = "Designer & Developer";
const bio =
  "I craft digital experiences that live at the intersection of design and engineering. Every pixel intentional, every interaction considered.";
const contactEmail = "hello@rolio.dev";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const projects = await getPublishedProjects();
  const featured = projects.slice(0, 3);

  return (
    <>
      {/* === Hero Section === */}
      <section className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 sm:px-6">
        <div className="grain-overlay" />
        <div className="mx-auto w-full max-w-5xl">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-2 text-sm font-medium tracking-widest uppercase text-accent">
              <span className="inline-block size-1.5 rounded-full bg-accent" />
              Portfolio
            </p>
            <h1 className="text-5xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-7xl md:text-8xl lg:text-9xl">
              Design &
              <br />
              <span className="text-accent">Engineer</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {tagline}. {bio}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-all duration-300 hover:gap-3 hover:bg-accent"
              >
                View Projects
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href={`mailto:${contactEmail}`}
                className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:border-accent hover:text-accent"
              >
                <Mail className="size-4" />
                Get in Touch
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs tracking-widest uppercase text-muted-foreground">
              Scroll
            </span>
            <div className="h-8 w-px bg-gradient-to-b from-muted-foreground/50 to-transparent" />
          </div>
        </div>
      </section>

      {/* === Work Section === */}
      <section className="px-4 pb-24 sm:px-6" id="work">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 flex flex-col gap-2">
            <p className="text-sm font-medium tracking-widest uppercase text-accent">
              Projects
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Selected Work
            </h2>
            <p className="max-w-lg text-muted-foreground">{projectsIntro}</p>
          </div>

          {featured.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-12 text-center">
              <p className="text-muted-foreground">Projects coming soon.</p>
            </div>
          ) : (
            <div className="space-y-16">
              {featured.map((project, i) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group block"
                >
                  <article className="grid gap-6 sm:grid-cols-2 sm:gap-10">
                    <div
                      className={`overflow-hidden rounded-xl bg-muted ${i % 2 === 1 ? "sm:order-2" : ""}`}
                    >
                      <div className="aspect-[4/3] w-full bg-gradient-to-br from-accent/10 to-muted" />
                    </div>
                    <div
                      className={`flex flex-col justify-center ${i % 2 === 1 ? "sm:order-1" : ""}`}
                    >
                      <p className="mb-2 text-sm text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>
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

          <div className="mt-12 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4 decoration-muted-foreground/30 transition-colors hover:text-accent hover:decoration-accent"
            >
              View All Projects
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* === About Section === */}
      <section className="border-t border-border/40 px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-10 sm:grid-cols-5">
            <div className="sm:col-span-2">
              <p className="text-sm font-medium tracking-widest uppercase text-accent">
                About
              </p>
            </div>
            <div className="sm:col-span-3">
              <p className="text-lg leading-relaxed text-foreground sm:text-xl">
                {bio}
              </p>
              <p className="mt-4 text-muted-foreground">
                Every project starts with understanding the problem, then
                designing the right solution, and finally engineering it with
                care. I work with clients to create digital products that are
                both beautiful and functional.
              </p>
              <div className="mt-6">
                <Link
                  href={`mailto:${contactEmail}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent underline underline-offset-4 decoration-accent/30 transition-colors hover:decoration-accent"
                >
                  {contactEmail}
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

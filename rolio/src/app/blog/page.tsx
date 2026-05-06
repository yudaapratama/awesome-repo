import Link from "next/link";
import { getPublishedPosts, getAllTags } from "@/lib/data/posts";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blog",
};

interface PageProps {
  searchParams: Promise<{ tag?: string }>;
}

export default async function BlogPage({ searchParams }: PageProps) {
  const { tag } = await searchParams;

  const allTags = await getAllTags();
  const posts = await getPublishedPosts();

  const filtered = tag
    ? posts.filter((post) => post.tags.includes(tag))
    : posts;

  return (
    <>
      {/* Header */}
      <section className="px-4 pt-32 pb-12 sm:px-6 sm:pt-40">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-medium tracking-widest uppercase text-accent">
            Writing
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Blog
          </h1>
          <p className="mt-4 max-w-lg text-lg text-muted-foreground">
            Thoughts on design, development, and the craft of building things
            for the web.
          </p>
        </div>
      </section>

      {/* Tags filter */}
      {allTags.length > 0 && (
        <section className="px-4 pb-8 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-wrap gap-2">
              <Link
                href="/blog"
                className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                  !tag
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border text-muted-foreground hover:border-accent hover:text-foreground"
                }`}
              >
                All
              </Link>
              {allTags.map((t) => (
                <Link
                  key={t}
                  href={`/blog?tag=${encodeURIComponent(t)}`}
                  className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                    tag === t
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-border text-muted-foreground hover:border-accent hover:text-foreground"
                  }`}
                >
                  {t}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Posts */}
      <section className="px-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-5xl">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-16 text-center">
              <p className="text-muted-foreground">
                {tag
                  ? `No posts tagged "${tag}" yet.`
                  : "No posts published yet."}
              </p>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group block"
                >
                  <article className="flex h-full flex-col rounded-xl border border-border bg-card transition-colors hover:border-accent/30">
                    <div className="overflow-hidden rounded-t-xl bg-muted">
                      {post.coverImage ? (
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="aspect-[16/9] w-full bg-gradient-to-br from-accent/5 to-muted" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="mb-1 text-xs text-muted-foreground">
                        {new Date(post.publishedAt).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          }
                        )}
                      </p>
                      <h2 className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
                        {post.title}
                      </h2>
                      {post.excerpt && (
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                          {post.excerpt}
                        </p>
                      )}
                      {post.tags.length > 0 && (
                        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                          {post.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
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

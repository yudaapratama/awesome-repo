import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPostBySlug } from "@/lib/data/posts";

export const dynamic = "force-dynamic";

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <>
      {/* Back link */}
      <section className="px-4 pt-28 sm:px-6 sm:pt-32">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
            Back to Blog
          </Link>
        </div>
      </section>

      {/* Article header */}
      <article className="px-4 pt-8 pb-24 sm:px-6">
        <div className="mx-auto max-w-4xl">
          {/* Meta */}
          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <time dateTime={post.publishedAt.toISOString()}>
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            {post.tags.length > 0 && (
              <>
                <span className="text-muted-foreground/30">·</span>
                {post.tags.map((t) => (
                  <Link
                    key={t}
                    href={`/blog?tag=${encodeURIComponent(t)}`}
                    className="text-accent underline underline-offset-2 decoration-accent/30 transition-colors hover:decoration-accent"
                  >
                    {t}
                  </Link>
                ))}
              </>
            )}
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>
          )}

          {/* Cover image */}
          {post.coverImage && (
            <div className="mt-8 overflow-hidden rounded-2xl bg-muted">
              <img
                src={post.coverImage}
                alt={post.title}
                className="aspect-video w-full object-cover"
              />
            </div>
          )}

          {/* Content */}
          {post.content && (
            <div className="mt-12 prose max-w-none">
              {post.content.split("\n").map((line, i) => {
                if (line.startsWith("## ")) {
                  return (
                    <h2 key={i} className="mt-10 mb-4 text-2xl font-bold">
                      {line.replace("## ", "")}
                    </h2>
                  );
                }
                if (line.startsWith("### ")) {
                  return (
                    <h3 key={i} className="mt-8 mb-3 text-xl font-semibold">
                      {line.replace("### ", "")}
                    </h3>
                  );
                }
                if (line.trim() === "") return <br key={i} />;
                return (
                  <p key={i} className="mb-4 leading-relaxed text-foreground/85">
                    {line}
                  </p>
                );
              })}
            </div>
          )}
        </div>
      </article>
    </>
  );
}

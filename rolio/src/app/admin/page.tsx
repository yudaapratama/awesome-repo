import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import {
  FolderGit2,
  FileText,
  ArrowRight,
  Image,
  Settings,
} from "lucide-react";
import { getProjectCount, getRecentProjects } from "@/lib/data/projects";
import { getPostCount, getRecentPosts } from "@/lib/data/posts";

export default async function AdminDashboard() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const [projectsCount, postsCount, mediaCount, recentProjects, recentPosts] =
    await Promise.all([
      getProjectCount(),
      getPostCount(),
      prisma.media.count(),
      getRecentProjects(),
      getRecentPosts(),
    ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {session.user.name ?? "Admin"}.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Projects</CardTitle>
            <FolderGit2 className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectsCount}</div>
            <p className="text-xs text-muted-foreground">Total projects</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Posts</CardTitle>
            <FileText className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{postsCount}</div>
            <p className="text-xs text-muted-foreground">Total blog posts</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Media</CardTitle>
            <Image className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mediaCount}</div>
            <p className="text-xs text-muted-foreground">Uploaded files</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick links */}
      <div className="flex flex-wrap gap-2">
        <Link href="/admin/projects" className={buttonVariants({ variant: "outline", size: "sm" })}>
          <FolderGit2 className="mr-1 size-4" />
          Manage Projects
          <ArrowRight className="ml-1 size-3" />
        </Link>
        <Link href="/admin/posts" className={buttonVariants({ variant: "outline", size: "sm" })}>
          <FileText className="mr-1 size-4" />
          Manage Posts
          <ArrowRight className="ml-1 size-3" />
        </Link>
        <Link href="/admin/media" className={buttonVariants({ variant: "outline", size: "sm" })}>
          <Image className="mr-1 size-4" />
          Media Library
          <ArrowRight className="ml-1 size-3" />
        </Link>
        <Link href="/admin/settings" className={buttonVariants({ variant: "outline", size: "sm" })}>
          <Settings className="mr-1 size-4" />
          Site Settings
          <ArrowRight className="ml-1 size-3" />
        </Link>
      </div>

      {/* Recent items */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Projects</CardTitle>
            <CardDescription>Last 5 updated projects</CardDescription>
          </CardHeader>
          <CardContent>
            {recentProjects.length === 0 ? (
              <p className="text-sm text-muted-foreground">No projects yet.</p>
            ) : (
              <ul className="space-y-2">
                {recentProjects.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/admin/projects/${p.id}`}
                      className="flex items-center justify-between rounded-lg border p-3 text-sm transition-colors hover:bg-muted/50"
                    >
                      <span className="font-medium truncate">{p.title}</span>
                      <span
                        className={`shrink-0 text-xs ${
                          p.published
                            ? "text-green-600"
                            : "text-muted-foreground"
                        }`}
                      >
                        {p.published ? "Published" : "Draft"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Posts</CardTitle>
            <CardDescription>Last 5 updated posts</CardDescription>
          </CardHeader>
          <CardContent>
            {recentPosts.length === 0 ? (
              <p className="text-sm text-muted-foreground">No posts yet.</p>
            ) : (
              <ul className="space-y-2">
                {recentPosts.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/admin/posts/${p.id}`}
                      className="flex items-center justify-between rounded-lg border p-3 text-sm transition-colors hover:bg-muted/50"
                    >
                      <span className="font-medium truncate">{p.title}</span>
                      <span
                        className={`shrink-0 text-xs ${
                          p.published
                            ? "text-green-600"
                            : "text-muted-foreground"
                        }`}
                      >
                        {p.published ? "Published" : "Draft"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

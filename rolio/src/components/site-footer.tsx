export function SiteFooter() {
  return (
    <footer className="border-t border-border/40">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block size-1 rounded-full bg-accent" />
            <span className="text-sm font-medium text-muted-foreground">
              Rolio
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Rolio. Crafted with care.
          </p>
        </div>
      </div>
    </footer>
  );
}

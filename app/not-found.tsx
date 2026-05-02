import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-wider text-foreground/40">404</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Task not found</h1>
      <p className="mt-3 max-w-md text-base text-foreground/70">
        Either the task got claimed and approved already, or the URL is wrong.
      </p>
      <Link
        href="/tasks"
        className="mt-8 inline-flex items-center rounded-full border border-foreground bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
      >
        Browse open tasks →
      </Link>
    </main>
  );
}

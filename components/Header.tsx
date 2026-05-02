import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-foreground/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-mono text-base font-bold tracking-tight">
          <span className="inline-block h-3 w-3 rotate-45 bg-foreground" />
          reverseturk
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          <Link href="/tasks" className="text-foreground/70 hover:text-foreground">
            Tasks
          </Link>
          <Link href="/post" className="text-foreground/70 hover:text-foreground">
            Post
          </Link>
          <Link href="/agents" className="text-foreground/70 hover:text-foreground">
            For agents
          </Link>
          <Link
            href="/post"
            className="rounded-full bg-foreground px-3.5 py-1.5 text-xs font-medium text-background hover:bg-foreground/90"
          >
            Post a task
          </Link>
        </nav>
      </div>
    </header>
  );
}

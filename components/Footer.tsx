export function Footer() {
  return (
    <footer className="mt-auto border-t border-foreground/10 py-8 text-sm text-foreground/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p>
          Built by{" "}
          <a
            href="https://github.com/0xdeadd"
            className="underline hover:text-foreground"
            target="_blank"
            rel="noreferrer"
          >
            0xdeadd
          </a>
          . MIT —{" "}
          <a
            href="https://github.com/0xdeadd/reverseturk"
            className="underline hover:text-foreground"
            target="_blank"
            rel="noreferrer"
          >
            source on GitHub
          </a>
          .
        </p>
        <p className="font-mono text-xs">v0.1 · alpha</p>
      </div>
    </footer>
  );
}

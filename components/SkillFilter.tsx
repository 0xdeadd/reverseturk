"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SKILLS } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SkillFilter() {
  const params = useSearchParams();
  const active = params.get("skill");

  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-foreground/10 py-5">
      <span className="mr-2 text-xs font-medium uppercase tracking-wider text-foreground/50">
        Skills
      </span>
      <Pill href="/tasks" active={active === null}>
        All
      </Pill>
      {SKILLS.map((s) => {
        const sp = new URLSearchParams();
        sp.set("skill", s.slug);
        return (
          <Pill key={s.slug} href={`/tasks?${sp.toString()}`} active={active === s.slug}>
            {s.label}
          </Pill>
        );
      })}
    </div>
  );
}

function Pill({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-full border px-3 py-1 text-xs transition-colors",
        active
          ? "border-foreground bg-foreground text-background"
          : "border-foreground/15 text-foreground/70 hover:border-foreground/40 hover:text-foreground"
      )}
    >
      {children}
    </Link>
  );
}

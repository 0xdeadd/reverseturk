import Link from "next/link";
import type { Task } from "@/lib/data";
import { SKILLS } from "@/lib/data";
import { formatMoney, timeUntil, timeAgo } from "@/lib/utils";

const STATUS_STYLES: Record<Task["status"], string> = {
  open: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20",
  claimed: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20",
  submitted: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20",
  approved: "bg-foreground/10 text-foreground/70 border-foreground/15",
  disputed: "bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/20",
  expired: "bg-foreground/5 text-foreground/40 border-foreground/10",
};

export function TaskCard({ task }: { task: Task }) {
  const skillLabels = task.skills.map(
    (s) => SKILLS.find((sk) => sk.slug === s)?.label ?? s
  );

  return (
    <Link
      href={`/tasks/${task.slug}`}
      className="group flex flex-col gap-3 rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-5 transition-all hover:border-foreground/30 hover:bg-foreground/[0.04]"
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${STATUS_STYLES[task.status]}`}
        >
          {task.status}
        </span>
        <span className="font-mono text-base font-bold tabular-nums">
          {formatMoney(task.budgetCents)}
        </span>
      </div>
      <h3 className="text-base font-medium leading-tight group-hover:text-foreground">
        {task.title}
      </h3>
      <p className="line-clamp-2 text-sm text-foreground/60">{task.description}</p>
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-foreground/10 pt-3 text-xs text-foreground/55">
        <div className="flex flex-wrap gap-1.5">
          {skillLabels.slice(0, 3).map((s) => (
            <span key={s} className="rounded-full bg-foreground/5 px-2 py-0.5">
              {s}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 whitespace-nowrap">
          <span title="Posted">{timeAgo(task.createdAt)}</span>
          <span>·</span>
          <span title="Deadline" className="font-mono">
            {timeUntil(task.deadlineAt)} left
          </span>
        </div>
      </div>
    </Link>
  );
}

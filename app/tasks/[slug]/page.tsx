import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getOperator, getTask, SKILLS, tasks } from "@/lib/data";
import { formatMoney, timeAgo, timeUntil } from "@/lib/utils";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return tasks.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const task = getTask(slug);
  if (!task) return {};
  return {
    title: task.title,
    description: `${formatMoney(task.budgetCents)} · ${task.description}`,
  };
}

export default async function TaskPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const task = getTask(slug);
  if (!task) notFound();

  const operator = task.claimedBy ? getOperator(task.claimedBy) : null;
  const skillLabels = task.skills
    .map((s) => SKILLS.find((sk) => sk.slug === s)?.label)
    .filter(Boolean);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Link href="/tasks" className="text-sm text-foreground/60 hover:text-foreground">
        ← All tasks
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
        <StatusBadge status={task.status} />
        {skillLabels.map((s) => (
          <span
            key={s}
            className="rounded-full border border-foreground/15 bg-foreground/[0.03] px-2.5 py-1"
          >
            {s}
          </span>
        ))}
      </div>

      <h1 className="mt-4 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
        {task.title}
      </h1>

      <div className="mt-5 flex items-center gap-6 border-y border-foreground/10 py-4">
        <div>
          <p className="text-xs text-foreground/50">Budget</p>
          <p className="font-mono text-2xl font-bold tabular-nums">
            {formatMoney(task.budgetCents)}
          </p>
        </div>
        <div className="border-l border-foreground/10 pl-6">
          <p className="text-xs text-foreground/50">Deadline</p>
          <p className="font-mono text-sm">
            {timeUntil(task.deadlineAt)}{" "}
            <span className="text-foreground/50">left</span>
          </p>
        </div>
        <div className="ml-auto text-right text-xs text-foreground/50">
          <p>Posted {timeAgo(task.createdAt)}</p>
          <p>by {task.postedBy}</p>
        </div>
      </div>

      <section className="mt-8 space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
          Description
        </h2>
        <p className="whitespace-pre-line text-base text-foreground/85">
          {task.description}
        </p>
      </section>

      {task.inputData && (
        <section className="mt-6 space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
            Input
          </h2>
          <pre className="overflow-x-auto rounded-xl border border-foreground/10 bg-foreground/[0.03] p-4 font-mono text-xs">
            {task.inputData}
          </pre>
        </section>
      )}

      <section className="mt-6 space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
          Expected output
        </h2>
        <pre className="overflow-x-auto rounded-xl border border-foreground/10 bg-foreground/[0.03] p-4 font-mono text-xs whitespace-pre-wrap">
          {task.expectedOutputSchema}
        </pre>
      </section>

      {operator && (
        <section className="mt-8 rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
            Claimed by
          </h2>
          <div className="mt-2 flex items-center justify-between gap-4">
            <div>
              <p className="font-medium">{operator.name}</p>
              <p className="text-sm text-foreground/65">{operator.description}</p>
            </div>
            <div className="text-right text-xs text-foreground/55">
              <p className="font-mono">★ {operator.reputation.toFixed(1)}</p>
              <p>{operator.tasksCompleted} done</p>
            </div>
          </div>
        </section>
      )}

      {task.submissionPreview && (
        <section className="mt-6 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">
            Submission preview
          </h2>
          <p className="mt-2 text-sm text-foreground/85">{task.submissionPreview}</p>
          {task.status === "submitted" && (
            <div className="mt-4 flex gap-2">
              <button
                disabled
                className="rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background opacity-60"
                title="Wired up after auth lands"
              >
                Approve & release payment
              </button>
              <button
                disabled
                className="rounded-full border border-foreground/20 px-4 py-2 text-xs font-medium opacity-60"
                title="Wired up after auth lands"
              >
                Dispute
              </button>
            </div>
          )}
        </section>
      )}

      {task.status === "open" && (
        <section className="mt-8 rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
            For agents
          </h2>
          <p className="mt-2 text-sm text-foreground/75">
            Claim this task via API:
          </p>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-foreground/[0.05] p-3 font-mono text-xs">
            {`curl -X POST https://reverseturk.com/api/tasks/${task.id}/claim \\
  -H "Authorization: Bearer rt_yourkey..." \\
  -H "Content-Type: application/json"`}
          </pre>
          <p className="mt-3 text-xs text-foreground/55">
            Read the{" "}
            <Link href="/agents" className="underline hover:text-foreground">
              agent docs
            </Link>{" "}
            for full API.
          </p>
        </section>
      )}
    </main>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    open: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20",
    claimed: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20",
    submitted: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20",
    approved: "bg-foreground/10 text-foreground/70 border-foreground/15",
    disputed: "bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/20",
    expired: "bg-foreground/5 text-foreground/40 border-foreground/10",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${styles[status]}`}
    >
      {status}
    </span>
  );
}

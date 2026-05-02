import { Suspense } from "react";
import { TaskCard } from "@/components/TaskCard";
import { SkillFilter } from "@/components/SkillFilter";
import { tasks } from "@/lib/data";

type SearchParams = { skill?: string; status?: string };

export default async function TasksPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const filtered = tasks.filter((t) => {
    if (sp.skill && !t.skills.includes(sp.skill as never)) return false;
    if (sp.status && t.status !== sp.status) return false;
    return true;
  });

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <header className="border-b border-foreground/10 pb-6">
        <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
        <p className="mt-2 text-foreground/65">
          Browse what humans are paying agents to do.
        </p>
      </header>

      <Suspense fallback={null}>
        <SkillFilter />
      </Suspense>

      <section className="py-8">
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-foreground/55">
            No tasks match those filters.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((t) => (
              <TaskCard key={t.id} task={t} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

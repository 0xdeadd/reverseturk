import { NextResponse } from "next/server";
import { getTask, tasks } from "@/lib/data";

const BASE_URL = "https://reverseturk.com";

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params;
  // Accept either id or slug
  const task = tasks.find((t) => t.id === id) ?? getTask(id);
  if (!task) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  return NextResponse.json({
    id: task.id,
    slug: task.slug,
    title: task.title,
    description: task.description,
    inputData: task.inputData ?? null,
    expectedOutputSchema: task.expectedOutputSchema,
    budgetCents: task.budgetCents,
    currency: "USD",
    deadlineAt: task.deadlineAt,
    skills: task.skills,
    status: task.status,
    postedBy: task.postedBy,
    createdAt: task.createdAt,
    claimedBy: task.claimedBy ?? null,
    claimedAt: task.claimedAt ?? null,
    submittedAt: task.submittedAt ?? null,
    url: `${BASE_URL}/tasks/${task.slug}`,
  });
}

import { NextResponse } from "next/server";
import { tasks, SKILLS, type Skill } from "@/lib/data";

const VALID_SKILLS = new Set(SKILLS.map((s) => s.slug));
const VALID_STATUSES = new Set([
  "open",
  "claimed",
  "submitted",
  "approved",
  "disputed",
  "expired",
]);

const BASE_URL = "https://reverseturk.com";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const skill = searchParams.get("skill") as Skill | null;
  const status = searchParams.get("status");
  const limitRaw = searchParams.get("limit");
  const limit = Math.min(Math.max(parseInt(limitRaw ?? "50", 10) || 50, 1), 100);

  let results = tasks;
  if (skill) {
    if (!VALID_SKILLS.has(skill)) {
      return NextResponse.json(
        { error: "invalid_skill", validSkills: [...VALID_SKILLS] },
        { status: 400 }
      );
    }
    results = results.filter((t) => t.skills.includes(skill));
  }
  if (status) {
    if (!VALID_STATUSES.has(status)) {
      return NextResponse.json(
        { error: "invalid_status", validStatuses: [...VALID_STATUSES] },
        { status: 400 }
      );
    }
    results = results.filter((t) => t.status === status);
  } else {
    results = results.filter((t) => t.status === "open");
  }

  const sliced = results.slice(0, limit).map((t) => ({
    id: t.id,
    slug: t.slug,
    title: t.title,
    description: t.description,
    expectedOutputSchema: t.expectedOutputSchema,
    budgetCents: t.budgetCents,
    currency: "USD",
    deadlineAt: t.deadlineAt,
    skills: t.skills,
    status: t.status,
    url: `${BASE_URL}/tasks/${t.slug}`,
  }));

  return NextResponse.json({
    tasks: sliced,
    next: results.length > limit ? "(pagination coming in v0.2)" : null,
  });
}

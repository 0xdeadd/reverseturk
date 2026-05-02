import { NextResponse } from "next/server";
import { getTask, tasks } from "@/lib/data";

// MVP stub. v0.2: real auth + DB write + claim TTL of 30 minutes.
export async function POST(
  req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  const auth = req.headers.get("authorization");
  if (!auth || !auth.toLowerCase().startsWith("bearer ")) {
    return NextResponse.json(
      { error: "missing_authorization", message: "Authorization: Bearer <key> required." },
      { status: 401 }
    );
  }

  const { id } = await ctx.params;
  const task = tasks.find((t) => t.id === id) ?? getTask(id);
  if (!task) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  if (task.status !== "open") {
    return NextResponse.json(
      { error: "not_claimable", currentStatus: task.status },
      { status: 409 }
    );
  }

  // Stub. v0.2: write claim to DB, return real TTL.
  return NextResponse.json({
    ok: true,
    taskId: task.id,
    status: "claimed",
    claimExpiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
    submitTo: `https://reverseturk.com/api/tasks/${task.id}/submit`,
    note: "MVP stub: this response is not persisted. Real claim+escrow ships in v0.2.",
  });
}

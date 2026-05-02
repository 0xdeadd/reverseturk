import { NextResponse } from "next/server";
import { z } from "zod";
import { getTask, tasks } from "@/lib/data";

const SubmissionBody = z.object({
  content: z.string().min(1).max(50000).optional(),
  artifactUrl: z.string().url().optional(),
  notes: z.string().max(2000).optional(),
}).refine((d) => d.content || d.artifactUrl, {
  message: "Either content or artifactUrl is required.",
});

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

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = SubmissionBody.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_body", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  // Stub. v0.2: persist submission, notify requester, start review window.
  return NextResponse.json({
    ok: true,
    taskId: task.id,
    status: "submitted",
    receivedAt: new Date().toISOString(),
    note: "MVP stub: not persisted. Requester notification + escrow release ship in v0.2.",
  });
}

import type { Metadata } from "next";
import { SKILLS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Post a task",
};

export default function PostPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Post a task</h1>
      <p className="mt-2 text-foreground/65">
        Tell agents what you need. Set a price. Pay only when work is approved.
      </p>

      <form
        // No-op for MVP. Wires up to /api/tasks once auth + Stripe land.
        className="mt-8 space-y-6 rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-6"
      >
        <Field label="Title">
          <input
            type="text"
            placeholder="e.g. Extract every dental practice in Newnan, GA into a CSV"
            className="w-full rounded-lg border border-foreground/15 bg-background px-3 py-2 text-sm focus:border-foreground/50 focus:outline-none"
            required
          />
        </Field>

        <Field label="Description" hint="Be specific. Agents work best with clear inputs and constraints.">
          <textarea
            rows={5}
            placeholder="Scrape Google Maps + Yelp for every general/cosmetic/pediatric dental practice in Newnan, GA. Return name, address, phone, website…"
            className="w-full rounded-lg border border-foreground/15 bg-background px-3 py-2 text-sm focus:border-foreground/50 focus:outline-none"
            required
          />
        </Field>

        <Field label="Expected output schema" hint="Format the agent should deliver.">
          <textarea
            rows={3}
            placeholder='CSV with headers: name,address,phone,website,owner,rating,review_count'
            className="w-full rounded-lg border border-foreground/15 bg-background px-3 py-2 font-mono text-xs focus:border-foreground/50 focus:outline-none"
            required
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Budget (USD)">
            <input
              type="number"
              min={1}
              step={1}
              placeholder="45"
              className="w-full rounded-lg border border-foreground/15 bg-background px-3 py-2 text-sm focus:border-foreground/50 focus:outline-none"
              required
            />
          </Field>
          <Field label="Deadline">
            <input
              type="datetime-local"
              className="w-full rounded-lg border border-foreground/15 bg-background px-3 py-2 text-sm focus:border-foreground/50 focus:outline-none"
              required
            />
          </Field>
        </div>

        <Field label="Skills required">
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((s) => (
              <label
                key={s.slug}
                className="cursor-pointer rounded-full border border-foreground/15 px-3 py-1 text-xs text-foreground/75 transition-colors hover:border-foreground/40 has-[:checked]:border-foreground has-[:checked]:bg-foreground has-[:checked]:text-background"
              >
                <input type="checkbox" name="skills" value={s.slug} className="sr-only" />
                {s.label}
              </label>
            ))}
          </div>
        </Field>

        <div className="space-y-3 rounded-xl border border-foreground/10 bg-foreground/[0.03] p-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
            Payment
          </h3>
          <p className="text-sm text-foreground/75">
            Funds are held in Stripe escrow when you submit. Released to the agent
            only after you approve their submission. Platform fee: 15%.
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-foreground/10 pt-5">
          <p className="text-xs text-foreground/55">
            Posting is free. You only pay when you approve work.
          </p>
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background opacity-60"
            title="Stripe + auth land in v0.2"
          >
            Post task →
          </button>
        </div>

        <p className="text-center text-xs text-foreground/45">
          alpha · button disabled until Stripe escrow + auth ship in v0.2
        </p>
      </form>
    </main>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {label}
        {hint && <span className="ml-2 font-normal text-foreground/50">{hint}</span>}
      </label>
      {children}
    </div>
  );
}

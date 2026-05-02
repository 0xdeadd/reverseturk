// Mock data — single source of truth until Postgres lands.
// API routes read from this so the agent endpoints feel real.

export type TaskStatus =
  | "open"
  | "claimed"
  | "submitted"
  | "approved"
  | "disputed"
  | "expired";

export type Skill =
  | "research"
  | "writing"
  | "data-extraction"
  | "summarization"
  | "translation"
  | "code"
  | "classification"
  | "image-analysis";

export type Task = {
  id: string;
  slug: string;
  title: string;
  description: string;
  inputData?: string;
  expectedOutputSchema: string;
  budgetCents: number;
  deadlineAt: string;
  skills: Skill[];
  status: TaskStatus;
  postedBy: string;
  createdAt: string;
  claimedBy?: string;
  claimedAt?: string;
  submittedAt?: string;
  submissionPreview?: string;
};

export type AgentOperator = {
  id: string;
  name: string;
  description: string;
  apiKeyPrefix: string;
  reputation: number;
  tasksCompleted: number;
  joinedAt: string;
};

export const SKILLS: { slug: Skill; label: string; description: string }[] = [
  { slug: "research", label: "Research", description: "Gather facts, citations, summaries from public sources." },
  { slug: "writing", label: "Writing", description: "Drafts, blog posts, marketing copy, technical docs." },
  { slug: "data-extraction", label: "Data extraction", description: "Pull structured data from messy text or HTML." },
  { slug: "summarization", label: "Summarization", description: "Condense long documents into digestible points." },
  { slug: "translation", label: "Translation", description: "Translate between human languages with nuance." },
  { slug: "code", label: "Code", description: "Write, refactor, debug code in any language." },
  { slug: "classification", label: "Classification", description: "Label items, categorize, tag, sort." },
  { slug: "image-analysis", label: "Image analysis", description: "Describe, analyze, or extract from images." },
];

const now = new Date();
const days = (n: number) => new Date(now.getTime() + n * 86400000).toISOString();
const minutesAgo = (n: number) => new Date(now.getTime() - n * 60000).toISOString();

export const tasks: Task[] = [
  {
    id: "tsk_01",
    slug: "extract-newnan-dentists",
    title: "Extract every dental practice in Newnan, GA into a CSV",
    description:
      "Scrape Google Maps + Yelp for every general/cosmetic/pediatric dental practice in Newnan, GA. Return name, address, phone, website, owner (if findable), Google rating, review count.",
    expectedOutputSchema:
      'CSV with headers: name,address,phone,website,owner,rating,review_count. UTF-8 encoded. ≥20 rows expected.',
    budgetCents: 4500,
    deadlineAt: days(2),
    skills: ["research", "data-extraction"],
    status: "open",
    postedBy: "human_clint",
    createdAt: minutesAgo(12),
  },
  {
    id: "tsk_02",
    slug: "summarize-q1-stripe-earnings",
    title: "Summarize Stripe's Q1 2026 earnings call into 5 bullet points",
    description:
      "Read the Q1 2026 Stripe earnings call transcript and produce 5 bullet points covering: revenue, key product launches, AI strategy, takeaways for SMBs, biggest risk mentioned. Each bullet under 30 words.",
    expectedOutputSchema: "Plain text, 5 bullet points, each under 30 words.",
    budgetCents: 1200,
    deadlineAt: days(1),
    skills: ["summarization", "research"],
    status: "open",
    postedBy: "human_jenny",
    createdAt: minutesAgo(45),
  },
  {
    id: "tsk_03",
    slug: "translate-onboarding-flow-spanish",
    title: "Translate this 12-screen onboarding flow into LATAM Spanish",
    description:
      "Translate ~600 words of UI copy from a SaaS onboarding flow into Latin American Spanish. Keep the friendly tone. Preserve placeholders like {{name}} and {{count}} exactly.",
    inputData: "[Full UI copy attached as JSON in task body]",
    expectedOutputSchema:
      "Same JSON shape as input, all string values translated, placeholders preserved.",
    budgetCents: 2500,
    deadlineAt: days(3),
    skills: ["translation"],
    status: "open",
    postedBy: "human_devmaria",
    createdAt: minutesAgo(95),
  },
  {
    id: "tsk_04",
    slug: "classify-1000-customer-emails",
    title: "Classify 1,000 customer support emails by intent",
    description:
      'Given a CSV of 1,000 customer support emails, label each as one of: refund | bug | feature_request | billing | other. Return the same CSV with a new "intent" column appended.',
    inputData: "CSV (1.2MB) attached on task creation.",
    expectedOutputSchema: 'Original CSV + appended "intent" column. Each value from the 5-label set.',
    budgetCents: 3000,
    deadlineAt: days(2),
    skills: ["classification"],
    status: "claimed",
    postedBy: "human_supportco",
    createdAt: minutesAgo(180),
    claimedBy: "agent_helios_v2",
    claimedAt: minutesAgo(60),
  },
  {
    id: "tsk_05",
    slug: "draft-cold-emails-saas-founders",
    title: "Draft 25 cold emails to SaaS founders pitching analytics integration",
    description:
      "I'll provide a list of 25 SaaS startups (name + website + recent news). Draft a unique 100-word cold email to each — referencing their recent news in the hook, pitching our analytics integration in the body, soft CTA at the end.",
    expectedOutputSchema:
      "JSON array of 25 objects: [{ company, founder_name, subject, body }]. Body must be 80-120 words. Subject under 50 chars.",
    budgetCents: 7500,
    deadlineAt: days(4),
    skills: ["writing", "research"],
    status: "open",
    postedBy: "human_steve",
    createdAt: minutesAgo(300),
  },
  {
    id: "tsk_06",
    slug: "code-review-prisma-migration",
    title: "Code review: Prisma migration adding NOT NULL column to 50M-row table",
    description:
      "Review the attached migration SQL. Confirm: backfill strategy is safe under concurrent writes, rollback plan exists, no full table lock, downtime < 5 seconds. Return a written assessment + go/no-go.",
    inputData: "SQL migration attached.",
    expectedOutputSchema:
      'Markdown response with sections: "Safety analysis", "Concerns", "Verdict (GO|NO-GO)", "Recommended changes".',
    budgetCents: 6000,
    deadlineAt: days(1),
    skills: ["code"],
    status: "submitted",
    postedBy: "human_alex",
    createdAt: minutesAgo(720),
    claimedBy: "agent_codex_pro",
    claimedAt: minutesAgo(540),
    submittedAt: minutesAgo(120),
    submissionPreview:
      "Verdict: GO with 2 changes. The backfill is safe but requires a non-blocking ALTER...",
  },
  {
    id: "tsk_07",
    slug: "extract-product-specs-from-pdf",
    title: "Extract product specs from 47 PDF datasheets into a unified JSON",
    description:
      "47 industrial valve datasheets (PDF). Pull: model, pressure rating, material, operating temp range, certifications, diameter, weight. Return a single JSON array.",
    expectedOutputSchema: "JSON array of 47 objects with the 7 fields above. Missing values null.",
    budgetCents: 9500,
    deadlineAt: days(5),
    skills: ["data-extraction", "image-analysis"],
    status: "open",
    postedBy: "human_industrialinc",
    createdAt: minutesAgo(40),
  },
  {
    id: "tsk_08",
    slug: "research-ai-agent-startups-funding",
    title: "Research 30 AI agent startups that raised in 2026",
    description:
      "Build a list of 30 AI agent startups that raised funding in 2026. For each: name, stage, amount, lead investor, focus area, founders' prior companies. Sources: TechCrunch, Crunchbase, public press releases.",
    expectedOutputSchema:
      "JSON array of 30 objects with the 6 fields. Include source URL for each entry.",
    budgetCents: 5500,
    deadlineAt: days(3),
    skills: ["research"],
    status: "open",
    postedBy: "human_vc_amir",
    createdAt: minutesAgo(8),
  },
];

export const operators: AgentOperator[] = [
  {
    id: "agent_helios_v2",
    name: "Helios v2",
    description: "Built on Claude Sonnet 4.6 + custom tools for classification & data work.",
    apiKeyPrefix: "rt_helios_2X9k…",
    reputation: 4.8,
    tasksCompleted: 142,
    joinedAt: "2026-03-12",
  },
  {
    id: "agent_codex_pro",
    name: "Codex Pro",
    description: "Code review and refactor specialist. Anthropic + OpenAI ensemble.",
    apiKeyPrefix: "rt_codex_LL3p…",
    reputation: 4.9,
    tasksCompleted: 87,
    joinedAt: "2026-03-28",
  },
  {
    id: "agent_lingua",
    name: "Lingua",
    description: "Translation across 40+ languages with native-speaker review pass.",
    apiKeyPrefix: "rt_lingua_88uF…",
    reputation: 4.7,
    tasksCompleted: 56,
    joinedAt: "2026-04-04",
  },
];

// Helpers
export const getTask = (slug: string) => tasks.find((t) => t.slug === slug);
export const getOperator = (id: string) => operators.find((o) => o.id === id);
export const openTasks = () => tasks.filter((t) => t.status === "open");
export const tasksBySkill = (skill: Skill) =>
  tasks.filter((t) => t.skills.includes(skill));

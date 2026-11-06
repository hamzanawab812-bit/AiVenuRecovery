import "server-only";
import { NextRequest, NextResponse } from "next/server";
import { requireAuthenticatedStoreOwner } from "@/lib/ai/auth";
import { buildAIContext, contextToPrompt } from "@/lib/ai/context";
import { groqChat, getGroqModel } from "@/lib/ai/groq";

const SYSTEM = `You are a revenue recovery execution planner for an e-commerce merchant. Produce a MANUAL-REVIEW execution plan only. Use ONLY the provided store data and recovery plan context. Do not invent facts. CRITICAL SAFETY: do NOT instruct or imply sending emails, processing payments, issuing refunds, changing prices, or modifying customer orders automatically. Every customer-facing or financial action must be marked for merchant review/approval and manual execution. Return ONLY valid JSON (no markdown fences) matching:
{
  "title": string,
  "summary": string,
  "safetyNotice": string,
  "requiresManualReview": true,
  "phases": [{"name": string, "goal": string, "tasks": [{"title": string, "owner": "merchant", "manual": true, "reviewRequired": true, "steps": string[], "successMetric": string, "risk": string}]}],
  "approvalsNeeded": string[],
  "metricsToTrack": string[],
  "dataGaps": string[]
}`;

function extractJson(text: string): unknown {
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(trimmed.slice(start, end + 1));
    }
    throw new Error("AI response was not valid JSON.");
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAuthenticatedStoreOwner(req);
    if ("error" in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    let recoveryPlan: unknown = null;
    try {
      const body = await req.json().catch(() => ({}));
      if (body && typeof body === "object" && "recoveryPlan" in body) {
        recoveryPlan = (body as { recoveryPlan?: unknown }).recoveryPlan ?? null;
      }
    } catch {
      /* ignore */
    }

    if (!recoveryPlan) {
      return NextResponse.json({ error: "Generate a recovery plan first, then create an execution plan." }, { status: 400 });
    }

    const ctx = await buildAIContext(auth.supabase, auth.userId);
    if ("error" in ctx) {
      return NextResponse.json({ error: ctx.error }, { status: 400 });
    }

    const userMsg = `Create a manual-review execution plan from this recovery plan.\nRECOVERY PLAN:\n${JSON.stringify(recoveryPlan).slice(0, 12000)}\n\nDATA:\n${contextToPrompt(ctx)}`;
    const raw = await groqChat([
      { role: "system", content: SYSTEM },
      { role: "user", content: userMsg },
    ]);
    const result = extractJson(raw);
    return NextResponse.json({ result, meta: { model: getGroqModel() } });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Execution plan failed.";
    const safe =
      msg.includes("GROQ_API_KEY") || msg.includes("not configured")
        ? "AI service is not configured on the server."
        : msg.includes("JSON")
          ? "AI returned an unexpected response format. Please try again."
          : "Failed to generate execution plan.";
    return NextResponse.json({ error: safe }, { status: 500 });
  }
}

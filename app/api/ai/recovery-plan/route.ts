import "server-only";
import { NextRequest, NextResponse } from "next/server";
import { requireAuthenticatedStoreOwner } from "@/lib/ai/auth";
import { buildAIContext, contextToPrompt } from "@/lib/ai/context";
import { groqChat, getGroqModel } from "@/lib/ai/groq";

const SYSTEM = `You are a revenue recovery planner for an e-commerce store. Use ONLY the provided store data and (if present) investigation context. Do not invent customers, orders, products, revenue figures, or events. If data is insufficient, state it clearly. Never recommend executing payments, refunds, or customer communications automatically; recommendations must be for the merchant to review/approve. Return ONLY valid JSON (no markdown fences) matching this shape:
{
  "summary": string,
  "revenueLeak": {"title": string, "estimatedMonthlyLoss": number|null, "rootCause": string},
  "estimatedRecovery": {"low": number|null, "high": number|null, "timeframe": string, "basis": string},
  "confidence": number|null,
  "confidenceBasis": string,
  "actions": [{"title": string, "description": string, "impact": string, "priority": "high"|"medium"|"low", "status": "recommended", "steps": string[]}],
  "customerFollowUps": [{"segment": string, "recommendation": string, "priority": "high"|"medium"|"low", "rationale": string}],
  "executionOrder": string[],
  "explanations": [{"topic": string, "detail": string}],
  "dataGaps": string[]
}
Confidence rules (honest, evidence-based; do not invent): set confidence (0-100 integer) and confidenceBasis from ACTUAL data quality/coverage (order/customer counts, signal coverage, time span, dataLimitations, and whether investigation context is present). If sparse or key signals missing, set confidence low (or null) and explain. Never guess.`;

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

    let investigation: unknown = null;
    try {
      const body = await req.json().catch(() => ({}));
      if (body && typeof body === "object" && "investigation" in body) {
        investigation = (body as { investigation?: unknown }).investigation ?? null;
      }
    } catch {
      /* ignore */
    }

    const ctx = await buildAIContext(auth.supabase, auth.userId);
    if ("error" in ctx) {
      return NextResponse.json({ error: ctx.error }, { status: 400 });
    }

    const userMsg = `Create a recovery plan JSON grounded in this data.\n${investigation ? `INVESTIGATION CONTEXT:\n${JSON.stringify(investigation).slice(0, 12000)}\n` : ""}\nDATA:\n${contextToPrompt(ctx)}`;
    const raw = await groqChat([
      { role: "system", content: SYSTEM },
      { role: "user", content: userMsg },
    ]);
    const result = extractJson(raw);
    return NextResponse.json({ result, meta: { model: getGroqModel() } });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Recovery plan failed.";
    const safe =
      msg.includes("GROQ_API_KEY") || msg.includes("not configured")
        ? "AI service is not configured on the server."
        : msg.includes("JSON")
          ? "AI returned an unexpected response format. Please try again."
          : "Failed to generate recovery plan.";
    return NextResponse.json({ error: safe }, { status: 500 });
  }
}

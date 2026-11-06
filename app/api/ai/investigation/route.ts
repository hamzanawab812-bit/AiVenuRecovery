import "server-only";
import { NextRequest, NextResponse } from "next/server";
import { requireAuthenticatedStoreOwner } from "@/lib/ai/auth";
import { buildAIContext, contextToPrompt } from "@/lib/ai/context";
import { groqChat, getGroqModel } from "@/lib/ai/groq";

const SYSTEM = `You are a revenue recovery analyst for an e-commerce store. Use ONLY the provided store data. Do not invent customers, orders, products, revenue figures, or events not present in the data. If the data is insufficient for a conclusion, say so explicitly and state what is missing. Respect the listed data limitations. Never recommend executing payments, refunds, or customer communications automatically. Return ONLY valid JSON (no markdown fences) matching this shape:
{
  "summary": string,
  "revenueLeak": {"title": string, "estimatedMonthlyLoss": number|null, "confidence": number|null, "confidenceBasis": string, "problem": string},
  "evidence": string[],
  "risks": [{"title": string, "detail": string, "severity": "high"|"medium"|"low"}],
  "failedOrAbandonedSignals": [{"orderId": string|null, "reason": string, "detail": string}],
  "atRiskCustomers": [{"customerId": string|null, "name": string|null, "risk": string, "basis": string}],
  "rootCause": {"title": string, "explanation": string},
  "recommendations": [{"title": string, "detail": string, "priority": "high"|"medium"|"low"}],
  "dataGaps": string[]
}
Confidence rules (honest, evidence-based; do not invent): set confidence (0-100 integer) and confidenceBasis from the ACTUAL data quality/coverage only. Consider: number of orders/customers, presence of relevant status/payment signals, time coverage, and listed dataLimitations. If evidence is sparse or key signals are missing, set confidence low (or null) and explain in confidenceBasis. Never guess.`;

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

    // Optional: accept a focus hint (validated)
    let focus: string | undefined;
    try {
      const body = await req.json().catch(() => ({}));
      if (body && typeof body.focus === "string") {
        focus = body.focus.slice(0, 200);
      }
    } catch {
      /* ignore */
    }

    const ctx = await buildAIContext(auth.supabase, auth.userId);
    if ("error" in ctx) {
      return NextResponse.json({ error: ctx.error }, { status: 400 });
    }

    const userMsg = `Analyze this store data and produce the investigation JSON.\n${focus ? `User focus: ${focus}\n` : ""}\nDATA:\n${contextToPrompt(ctx)}`;
    const raw = await groqChat([
      { role: "system", content: SYSTEM },
      { role: "user", content: userMsg },
    ]);
    const result = extractJson(raw);
    return NextResponse.json({ result, meta: { model: getGroqModel() } });
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Investigation failed.";
    // Avoid leaking internal details; keep message safe.
    const safe =
      msg.includes("GROQ_API_KEY") || msg.includes("not configured")
        ? "AI service is not configured on the server."
        : msg.includes("JSON")
          ? "AI returned an unexpected response format. Please try again."
          : "Failed to generate investigation.";
    return NextResponse.json({ error: safe }, { status: 500 });
  }
}

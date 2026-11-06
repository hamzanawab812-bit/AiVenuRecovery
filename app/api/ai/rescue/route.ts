import "server-only";
import { NextRequest, NextResponse } from "next/server";
import { requireAuthenticatedStoreOwner } from "@/lib/ai/auth";
import { buildAIContext, contextToPrompt } from "@/lib/ai/context";
import { groqChat, getGroqModel } from "@/lib/ai/groq";

const SYSTEM = `You are an AI revenue rescue assistant for an e-commerce merchant. Use ONLY the provided store data. Do not invent facts. If data is limited, be explicit. Never recommend executing payments, refunds, or customer communications automatically. Return ONLY valid JSON (no markdown fences) matching:
{
  "headline": string,
  "summary": string,
  "agentActivity": [{"name": string, "description": string, "status": "completed"|"ready"|"warning", "finding": string}],
  "topIssues": [{"title": string, "impact": string, "evidence": string}],
  "recommendations": [{"title": string, "detail": string, "priority": "high"|"medium"|"low"}],
  "nextBestAction": string,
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

    const ctx = await buildAIContext(auth.supabase, auth.userId);
    if ("error" in ctx) {
      return NextResponse.json({ error: ctx.error }, { status: 400 });
    }

    const userMsg = `Run a revenue rescue analysis and return the JSON.\nDATA:\n${contextToPrompt(ctx)}`;
    const raw = await groqChat([
      { role: "system", content: SYSTEM },
      { role: "user", content: userMsg },
    ]);
    const result = extractJson(raw);
    return NextResponse.json({ result, meta: { model: getGroqModel() } });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Rescue failed.";
    const safe =
      msg.includes("GROQ_API_KEY") || msg.includes("not configured")
        ? "AI service is not configured on the server."
        : msg.includes("JSON")
          ? "AI returned an unexpected response format. Please try again."
          : "Failed to generate rescue analysis.";
    return NextResponse.json({ error: safe }, { status: 500 });
  }
}

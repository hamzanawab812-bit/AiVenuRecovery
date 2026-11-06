"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { callAI } from "@/lib/ai/client";

type RescueResult = {
  headline?: string;
  summary?: string;
  agentActivity?: { name?: string; description?: string; status?: string; finding?: string }[];
  recommendations?: { title?: string; detail?: string; priority?: string }[];
  nextBestAction?: string;
  dataGaps?: string[];
};
type ApiResponse = { result?: RescueResult; error?: string };

export default function RescueMyRevenue() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RescueResult | null>(null);

  const run = async () => {
    setLoading(true);
    setError(null);
    const res = await callAI<ApiResponse>("/api/ai/rescue");
    if (res.error) {
      setError(res.error);
      setResult(null);
    } else {
      const r = res.data?.result ?? null;
      setResult(r);
      try {
        if (r) {
          sessionStorage.setItem("ai_rescue", JSON.stringify(r));
          if (r.agentActivity) sessionStorage.setItem("ai_agent_activity", JSON.stringify(r.agentActivity));
        }
      } catch {
        /* ignore */
      }
    }
    setLoading(false);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 via-dark-card to-blue-600/5 p-8 mb-8">
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div className="max-w-2xl flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium mb-4">
            <span className={`w-1.5 h-1.5 rounded-full ${loading ? "bg-cyan-400 animate-pulse" : "bg-cyan-400"}`} />
            {loading ? "Analyzing real store data…" : "AI-Powered Recovery"}
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Rescue My Revenue</h3>
          <p className="text-sm text-slate-400 leading-relaxed mb-4">
            Fetches your store&apos;s Supabase data and uses Groq AI to generate recovery recommendations. No payments, refunds, or messages are sent automatically.
          </p>

          {error && <div className="mb-4 p-3 rounded-xl border border-rose-500/30 text-rose-300 text-sm">{error}</div>}

          {result && (
            <div className="mt-4 space-y-4">
              <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <p className="text-sm font-semibold text-white">{result.headline || "Rescue analysis"}</p>
                <p className="text-xs text-slate-300 mt-1">{result.summary}</p>
                {result.nextBestAction && (
                  <p className="text-xs text-cyan-300 mt-2"><span className="text-slate-400">Next best action:</span> {result.nextBestAction}</p>
                )}
              </div>
              {result.recommendations && result.recommendations.length > 0 && (
                <div className="space-y-2">
                  {result.recommendations.slice(0, 3).map((r, i) => (
                    <div key={i} className="text-xs text-slate-300 bg-white/5 rounded-lg p-3 border border-white/5">
                      <span className="text-white font-medium">{r.title}</span> <span className="text-slate-500 uppercase">({r.priority})</span> — {r.detail}
                    </div>
                  ))}
                </div>
              )}
              <div className="flex gap-3">
                <button onClick={() => router.push("/dashboard/investigation")} className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-medium hover:bg-white/15">Open Investigation</button>
                <button onClick={() => router.push("/dashboard/recovery-plan")} className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-medium hover:bg-white/15">Open Recovery Plan</button>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={run}
          disabled={loading}
          className="shrink-0 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20 flex items-center gap-2 disabled:opacity-60"
        >
          {loading ? (
            <span className="w-5 h-5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
            </svg>
          )}
          {loading ? "Running…" : result ? "Run Again" : "Rescue My Revenue"}
        </button>
      </div>
    </div>
  );
}

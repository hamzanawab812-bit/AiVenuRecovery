"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { callAI } from "@/lib/ai/client";

type ApiResponse = { result?: { summary?: string; revenueLeak?: { title?: string } }; error?: string };

export default function RevenueLeakAlert() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);

  const investigate = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await callAI<ApiResponse>("/api/ai/investigation");
    if (res.error) {
      setError(res.error);
    } else {
      const r = res.data?.result;
      if (r) {
        try { sessionStorage.setItem("ai_investigation", JSON.stringify(r)); } catch {}
        setSummary(r.revenueLeak?.title || r.summary || "Analysis complete.");
      }
      router.push("/dashboard/investigation");
    }
    setLoading(false);
  }, [router]);

  return (
    <div className="glow-card p-6 mb-8 border-rose-500/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 to-orange-500" />
      <div className="flex flex-col lg:flex-row lg:items-start gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Revenue Leak Detection</h3>
              <p className="text-xs text-slate-400">AI analysis using your Supabase store data (Groq)</p>
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-4 border border-white/5">
            <p className="text-sm text-slate-300">
              Run an AI investigation to analyze real orders, customers, and products for revenue-loss risks and root causes. Results are generated on demand; no mock data is shown here.
            </p>
            {summary && <p className="text-xs text-cyan-300 mt-2">{summary}</p>}
            {error && <p className="text-xs text-rose-300 mt-2">{error}</p>}
          </div>
        </div>

        <div className="flex lg:flex-col items-center justify-end gap-3">
          <button
            onClick={investigate}
            disabled={loading}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20 whitespace-nowrap disabled:opacity-60 flex items-center gap-2"
          >
            {loading && <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
            {loading ? "Investigating…" : "Investigate"}
          </button>
          <button onClick={() => router.push("/dashboard/recovery-plan")} className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap">
            Recovery Plan
          </button>
        </div>
      </div>
    </div>
  );
}

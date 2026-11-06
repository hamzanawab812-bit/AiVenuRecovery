"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import Link from "next/link";
import { callAI } from "@/lib/ai/client";

type InvestigationResult = {
  summary?: string;
  revenueLeak?: {
    title?: string;
    estimatedMonthlyLoss?: number | null;
    confidence?: number | null;
    confidenceBasis?: string;
    problem?: string;
  };
  evidence?: string[];
  risks?: { title?: string; detail?: string; severity?: string }[];
  failedOrAbandonedSignals?: { orderId?: string | null; reason?: string; detail?: string }[];
  atRiskCustomers?: { customerId?: string | null; name?: string | null; risk?: string; basis?: string }[];
  rootCause?: { title?: string; explanation?: string };
  recommendations?: { title?: string; detail?: string; priority?: string }[];
  dataGaps?: string[];
};

type ApiResponse = { result?: InvestigationResult; error?: string };

const workflowSteps = ["Data Analysis", "Risk & Pattern Analysis", "Root Cause", "Recommendations"];

function fmtMoney(n: number | null | undefined) {
  if (n == null || !Number.isFinite(n)) return "—";
  return `$${Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

function fmtConfidence(n: number | null | undefined): string {
  if (n == null || !Number.isFinite(n)) return "—";
  // Honest normalization: accept 0–1 (fraction) or 0–100 (percent). Do not invent values.
  const pct = n > 0 && n <= 1 ? n * 100 : n;
  const clamped = Math.max(0, Math.min(100, pct));
  const rounded = Math.round(clamped * 10) / 10;
  return Number.isInteger(rounded) ? `${rounded}%` : `${rounded.toFixed(1)}%`;
}

export default function InvestigationPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<InvestigationResult | null>(null);

  const run = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await callAI<ApiResponse>("/api/ai/investigation");
    if (res.error) {
      setError(res.error);
      setResult(null);
    } else {
      setResult(res.data?.result ?? null);
      try {
        if (res.data?.result) sessionStorage.setItem("ai_investigation", JSON.stringify(res.data.result));
      } catch {
        /* ignore */
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    run();
  }, [run]);

  const agents = useMemo(() => {
    const done = !!result && !loading && !error;
    return [
      { name: "Data Analyst Agent", status: done ? "Completed" : loading ? "Running" : "Idle", description: "Analyzed orders, products, customers, and revenue signals from Supabase.", icon: "data" },
      { name: "Risk & Pattern Agent", status: done ? "Completed" : loading ? "Running" : "Idle", description: "Evaluated payment/order status patterns and at-risk signals.", icon: "customer" },
      { name: "Product Performance Agent", status: done ? "Completed" : loading ? "Running" : "Idle", description: "Reviewed product and order composition signals.", icon: "product" },
      { name: "Root Cause Agent", status: done ? "Completed" : loading ? "Running" : "Idle", description: "Identified likely revenue-loss drivers based on available data.", icon: "root" },
    ];
  }, [result, loading, error]);

  const leak = result?.revenueLeak;
  const evidence = result?.evidence ?? [];
  const root = result?.rootCause;
  const recs = result?.recommendations ?? [];
  const risks = result?.risks ?? [];
  const atRisk = result?.atRiskCustomers ?? [];
  const signals = result?.failedOrAbandonedSignals ?? [];
  const gaps = result?.dataGaps ?? [];

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar activeItem="Revenue Problems" />
      <div className="md:ml-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Revenue Leak Investigation</h1>
              <p className="text-sm text-slate-400 mt-1">AI analysis grounded in your store&apos;s Supabase data</p>
            </div>
            <button
              onClick={run}
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 text-sm font-medium hover:bg-white/10 disabled:opacity-50"
            >
              {loading ? "Analyzing…" : "Re-run Analysis"}
            </button>
          </div>

          {error && (
            <div className="glow-card p-4 mb-6 border-rose-500/30 text-rose-300 text-sm">{error}</div>
          )}

          {loading && !result && (
            <div className="glow-card p-8 mb-8 text-slate-300 text-sm flex items-center gap-3">
              <span className="w-4 h-4 rounded-full border-2 border-cyan-400/40 border-t-cyan-400 animate-spin" />
              Fetching your store data and generating an AI investigation…
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="glow-card p-6">
              <p className="text-xs text-slate-400 mb-1">Revenue Leak</p>
              <p className="text-xl font-bold text-white">{leak?.title || (loading ? "Analyzing…" : "—")}</p>
            </div>
            <div className="glow-card p-6">
              <p className="text-xs text-slate-400 mb-1">Estimated Monthly Revenue Loss</p>
              <p className="text-2xl font-bold text-rose-400">{fmtMoney(leak?.estimatedMonthlyLoss ?? null)}</p>
              {leak?.confidence != null && (
                <p className="text-xs text-slate-500 mt-1">Confidence: {leak.confidence}%</p>
              )}
            </div>
            <div className="glow-card p-6">
              <p className="text-xs text-slate-400 mb-1">Problem</p>
              <p className="text-sm font-medium text-white">{leak?.problem || result?.summary || (loading ? "Analyzing…" : "—")}</p>
            </div>
          </div>

          <div className="glow-card p-6 mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Evidence</h3>
            {evidence.length === 0 ? (
              <p className="text-sm text-slate-400">{loading ? "Gathering evidence…" : "No evidence returned. Re-run analysis."}</p>
            ) : (
              <ul className="space-y-3">
                {evidence.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {risks.length > 0 && (
            <div className="glow-card p-6 mb-8">
              <h3 className="text-lg font-semibold text-white mb-4">Revenue Loss Risks</h3>
              <div className="space-y-3">
                {risks.map((r, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/5">
                    <p className="text-sm font-medium text-white">{r.title} <span className="text-xs text-slate-400 uppercase">({r.severity})</span></p>
                    <p className="text-xs text-slate-400 mt-1">{r.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {signals.length > 0 && (
            <div className="glow-card p-6 mb-8">
              <h3 className="text-lg font-semibold text-white mb-4">Failed / Abandoned Order Signals</h3>
              <ul className="space-y-2">
                {signals.map((s, i) => (
                  <li key={i} className="text-sm text-slate-300">
                    <span className="text-cyan-300">{s.reason}</span>{s.orderId ? ` (order ${String(s.orderId).slice(0, 8)}…)` : ""}: {s.detail}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {atRisk.length > 0 && (
            <div className="glow-card p-6 mb-8">
              <h3 className="text-lg font-semibold text-white mb-4">At-Risk Customers</h3>
              <div className="space-y-2">
                {atRisk.map((c, i) => (
                  <div key={i} className="text-sm text-slate-300 bg-white/5 rounded-lg p-3 border border-white/5">
                    <span className="text-white font-medium">{c.name || "Customer"}</span>: {c.risk} <span className="text-slate-500">— {c.basis}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-6">AI Investigation Workflow</h3>
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 mb-8">
              {workflowSteps.map((step, i) => (
                <div key={step} className="flex items-center gap-4 w-full lg:w-auto">
                  <div className="flex-1 lg:flex-none">
                    <div className="glow-card px-4 py-3 text-center"><p className="text-sm font-medium text-white">{step}</p></div>
                  </div>
                  {i < workflowSteps.length - 1 && (
                    <div className="hidden lg:block text-slate-500">→</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-6">Agent Pipeline</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {agents.map((agent) => (
                <div key={agent.name} className="glow-card p-5 flex items-start gap-4 hover:border-cyan-500/20 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 flex items-center justify-center text-cyan-400 shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75z" /></svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-white">{agent.name}</p>
                      <span className={`text-xs font-medium ${agent.status === "Completed" ? "text-emerald-400" : agent.status === "Running" ? "text-cyan-400" : "text-slate-400"}`}>{agent.status}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{agent.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glow-card p-6 mb-8 border-cyan-500/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600" />
            <h3 className="text-lg font-semibold text-white mb-2">Root Cause Identified</h3>
            <div className="bg-white/5 rounded-xl p-5 border border-white/5">
              <p className="text-sm text-slate-200 font-medium mb-1">{root?.title || (loading ? "Analyzing…" : "—")}</p>
              <p className="text-sm text-slate-300 leading-relaxed">{root?.explanation || "—"}</p>
            </div>
          </div>

          <div className="glow-card p-6 mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">AI Recommendations</h3>
            {recs.length === 0 ? (
              <p className="text-sm text-slate-400">{loading ? "Generating recommendations…" : "—"}</p>
            ) : (
              <div className="space-y-3 mb-6">
                {recs.map((r, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/5">
                    <p className="text-sm font-medium text-white">{r.title} <span className="text-xs text-slate-400 uppercase">({r.priority})</span></p>
                    <p className="text-xs text-slate-400 mt-1">{r.detail}</p>
                  </div>
                ))}
              </div>
            )}
            {gaps.length > 0 && (
              <div className="mb-6 p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
                <p className="text-xs font-medium text-amber-300 mb-2">Data gaps / limitations</p>
                <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                  {gaps.map((g, i) => <li key={i}>{g}</li>)}
                </ul>
              </div>
            )}
            <Link
              href="/dashboard/recovery-plan"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20 inline-flex items-center gap-2"
            >
              Generate Recovery Plan
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

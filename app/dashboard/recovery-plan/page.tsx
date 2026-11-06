"use client";

import { useCallback, useEffect, useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import Link from "next/link";
import { callAI } from "@/lib/ai/client";

type Action = { title?: string; description?: string; impact?: string; priority?: string; status?: string; steps?: string[] };
type FollowUp = { segment?: string; recommendation?: string; priority?: string; rationale?: string };
type PlanResult = {
  summary?: string;
  revenueLeak?: { title?: string; estimatedMonthlyLoss?: number | null; rootCause?: string };
  estimatedRecovery?: { low?: number | null; high?: number | null; timeframe?: string; basis?: string };
  confidence?: number | null;
  confidenceBasis?: string;
  actions?: Action[];
  customerFollowUps?: FollowUp[];
  executionOrder?: string[];
  explanations?: { topic?: string; detail?: string }[];
  dataGaps?: string[];
};
type ApiResponse = { result?: PlanResult; error?: string };
type ExecutionTask = { title?: string; owner?: string; manual?: boolean; reviewRequired?: boolean; steps?: string[]; successMetric?: string; risk?: string };
type ExecutionPhase = { name?: string; goal?: string; tasks?: ExecutionTask[] };
type ExecutionPlanResult = {
  title?: string; summary?: string; safetyNotice?: string; requiresManualReview?: boolean;
  phases?: ExecutionPhase[]; approvalsNeeded?: string[]; metricsToTrack?: string[]; dataGaps?: string[];
};
type ExecApiResponse = { result?: ExecutionPlanResult; error?: string };

const priorityColors: Record<string, string> = {
  high: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  medium: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  low: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
};

function money(n: number | null | undefined) {
  if (n == null || !Number.isFinite(n)) return null;
  return `$${Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

function fmtConfidence(n: number | null | undefined): string | null {
  if (n == null || !Number.isFinite(n)) return null;
  // Honest normalization: accept 0–1 (fraction) or 0–100 (percent). Do not invent values.
  const pct = n > 0 && n <= 1 ? n * 100 : n;
  const clamped = Math.max(0, Math.min(100, pct));
  const rounded = Math.round(clamped * 10) / 10;
  return Number.isInteger(rounded) ? `${rounded}%` : `${rounded.toFixed(1)}%`;
}

export default function RecoveryPlanPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PlanResult | null>(null);
  const [execLoading, setExecLoading] = useState(false);
  const [execError, setExecError] = useState<string | null>(null);
  const [execResult, setExecResult] = useState<ExecutionPlanResult | null>(null);

  const run = useCallback(async () => {
    setLoading(true);
    setError(null);
    let investigation: unknown = null;
    try {
      const raw = sessionStorage.getItem("ai_investigation");
      if (raw) investigation = JSON.parse(raw);
    } catch {
      /* ignore */
    }
    const res = await callAI<ApiResponse>("/api/ai/recovery-plan", { investigation });
    if (res.error) {
      setError(res.error);
      setResult(null);
    } else {
      setResult(res.data?.result ?? null);
    }
    setLoading(false);
  }, []);

  const createExecutionPlan = useCallback(async () => {
    if (!result) return;
    setExecLoading(true);
    setExecError(null);
    const res = await callAI<ExecApiResponse>("/api/ai/execution-plan", { recoveryPlan: result });
    if (res.error) {
      setExecError(res.error);
      setExecResult(null);
    } else {
      setExecResult(res.data?.result ?? null);
    }
    setExecLoading(false);
  }, [result]);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("ai_recovery_plan");
      if (raw) setResult(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("ai_execution_plan");
      if (raw) setExecResult(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      if (result) sessionStorage.setItem("ai_recovery_plan", JSON.stringify(result));
    } catch {
      /* ignore */
    }
  }, [result]);

  useEffect(() => {
    try {
      if (execResult) sessionStorage.setItem("ai_execution_plan", JSON.stringify(execResult));
    } catch {
      /* ignore */
    }
  }, [execResult]);

  const actions = result?.actions ?? [];
  const followUps = result?.customerFollowUps ?? [];
  const order = result?.executionOrder ?? [];
  const recov = result?.estimatedRecovery;
  const recLow = money(recov?.low);
  const recHigh = money(recov?.high);

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar activeItem="Recovery Plan" />
      <div className="md:ml-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">AI Recovery Plan</h1>
              <p className="text-sm text-slate-400 mt-1">AI-generated actions grounded in your Supabase data{result ? "" : ""}.</p>
            </div>
            <button onClick={run} disabled={loading} className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 disabled:opacity-60 shadow-lg shadow-cyan-500/20 flex items-center gap-2">
              {loading && <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
              {loading ? "Generating…" : result ? "Regenerate Plan" : "Generate Recovery Plan"}
            </button>
          </div>

          {error && <div className="glow-card p-4 mb-6 border-rose-500/30 text-rose-300 text-sm">{error}</div>}
          {loading && !result && (
            <div className="glow-card p-8 mb-8 text-slate-300 text-sm flex items-center gap-3">
              <span className="w-4 h-4 rounded-full border-2 border-cyan-400/40 border-t-cyan-400 animate-spin" />
              Building your recovery plan from real store data…
            </div>
          )}

          {!loading && !result && !error && (
            <div className="glow-card p-8 mb-8 border-cyan-500/20 text-center">
              <p className="text-slate-300 text-sm mb-4">Generate a personalized recovery plan from your real Supabase data using Groq AI.</p>
              <button onClick={run} className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 shadow-lg shadow-cyan-500/20">
                Generate Recovery Plan
              </button>
              <p className="text-xs text-slate-500 mt-3">Recommendations are for merchant review only. No payments, refunds, or messages are sent automatically.</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="glow-card p-6">
              <p className="text-xs text-slate-400 mb-1">Revenue Leak</p>
              <p className="text-xl font-bold text-white">{result?.revenueLeak?.title || (loading ? "Analyzing…" : "—")}</p>
            </div>
            <div className="glow-card p-6">
              <p className="text-xs text-slate-400 mb-1">Estimated Monthly Revenue Loss</p>
              <p className="text-2xl font-bold text-rose-400">{money(result?.revenueLeak?.estimatedMonthlyLoss) ?? "—"}</p>
            </div>
            <div className="glow-card p-6">
              <p className="text-xs text-slate-400 mb-1">Root Cause</p>
              <p className="text-sm font-medium text-white">{result?.revenueLeak?.rootCause || (loading ? "Analyzing…" : "—")}</p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-6">AI-Generated Action Plan</h3>
            {actions.length === 0 ? (
              <p className="text-sm text-slate-400">{loading ? "Generating actions…" : "No actions returned."}</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {actions.map((action, index) => {
                  const p = (action.priority || "medium").toLowerCase();
                  return (
                    <div key={index} className="glow-card p-6 flex flex-col gap-4 hover:border-cyan-500/20 transition-colors">
                      <div className="flex items-start justify-between gap-4">
                        <h4 className="text-sm font-semibold text-white leading-tight">{action.title}</h4>
                        <span className={`shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${priorityColors[p] || priorityColors.medium}`}>{action.priority || "medium"}</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{action.description}</p>
                      {action.steps && action.steps.length > 0 && (
                        <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                          {action.steps.slice(0, 5).map((s, i) => <li key={i}>{s}</li>)}
                        </ul>
                      )}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-3 border-t border-white/5">
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-wide text-slate-500">Impact</p>
                          <p className="text-xs text-cyan-300 font-medium mt-0.5">{action.impact || "—"}</p>
                        </div>
                        <div className="sm:text-right shrink-0">
                          <p className="text-[11px] uppercase tracking-wide text-slate-500">Status</p>
                          <p className="text-xs text-emerald-400 font-medium mt-0.5 capitalize">{action.status || "recommended"}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {followUps.length > 0 && (
            <div className="glow-card p-6 mb-8">
              <h3 className="text-lg font-semibold text-white mb-4">Customer Follow-up Recommendations</h3>
              <div className="space-y-3">
                {followUps.map((f, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/5">
                    <p className="text-sm font-medium text-white">{f.segment} <span className="text-xs text-slate-400 uppercase">({f.priority})</span></p>
                    <p className="text-xs text-slate-300 mt-1">{f.recommendation}</p>
                    {f.rationale && <p className="text-xs text-slate-500 mt-1">{f.rationale}</p>}
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-3">Recommendations are for merchant review. No customer communications are sent automatically.</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="glow-card p-6 border-cyan-500/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600" />
              <p className="text-xs text-slate-400 mb-2">Estimated Revenue Recovery</p>
              <p className="text-3xl font-bold text-white mb-1">
                {recLow && recHigh ? `${recLow} – ${recHigh}` : recLow || recHigh || "—"}{" "}
                <span className="text-sm font-medium text-slate-400">{recov?.timeframe ? `/ ${recov.timeframe}` : ""}</span>
              </p>
              <p className="text-xs text-slate-500">{recov?.basis || "Based on AI analysis of available data"}</p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="glow-card p-6 border-purple-500/20 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-blue-600" />
                <p className="text-xs text-slate-400 mb-2">AI Confidence</p>
                <p className="text-3xl font-bold text-white mb-1">{result?.confidence != null ? `${result.confidence}%` : "—"}</p>
                <p className="text-xs text-slate-500">Based on available historical data</p>
              </div>
              <div className="glow-card p-6 border-amber-500/20 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-600" />
                <p className="text-xs text-slate-400 mb-2">Data Gaps</p>
                <p className="text-3xl font-bold text-white mb-1">{(result?.dataGaps?.length ?? 0)}</p>
                <p className="text-xs text-slate-500">Limitations disclosed below</p>
              </div>
            </div>
          </div>

          {order.length > 0 && (
            <div className="glow-card p-6 mb-8 border-cyan-500/20">
              <h3 className="text-lg font-semibold text-white mb-4">Recommended Execution Order</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {order.map((step, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center text-cyan-300 text-sm font-bold shrink-0 border border-cyan-500/20">{index + 1}</div>
                    <p className="text-sm font-medium text-slate-200">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result?.explanations && result.explanations.length > 0 && (
            <div className="glow-card p-6 mb-8">
              <h3 className="text-lg font-semibold text-white mb-4">AI Explanations</h3>
              <div className="space-y-3">
                {result.explanations.map((e, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/5">
                    <p className="text-sm font-medium text-white">{e.topic}</p>
                    <p className="text-xs text-slate-400 mt-1">{e.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result?.dataGaps && result.dataGaps.length > 0 && (
            <div className="mb-8 p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
              <p className="text-xs font-medium text-amber-300 mb-2">Data gaps / limitations</p>
              <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                {result.dataGaps.map((g, i) => <li key={i}>{g}</li>)}
              </ul>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
            <button
              onClick={createExecutionPlan}
              disabled={!result || execLoading}
              title={!result ? "Generate a recovery plan first" : "Creates a manual-review plan (no automatic actions)"}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {execLoading && <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
              {execLoading ? "Creating Plan…" : execResult ? "Regenerate Execution Plan" : "Create Execution Plan (manual review required)"}
            </button>
            <Link href="/dashboard/investigation" className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:bg-white/10 hover:text-white transition-colors flex items-center justify-center gap-2">
              Back to Investigation
            </Link>
          </div>

          {execError && <div className="glow-card p-4 mb-6 border-rose-500/30 text-rose-300 text-sm">{execError}</div>}

          {execResult && (
            <div className="glow-card p-6 mb-8 border-cyan-500/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600" />
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">{execResult.title || "Execution Plan"}</h3>
                  <p className="text-sm text-slate-400 mt-1">{execResult.summary}</p>
                </div>
                <span className="shrink-0 text-xs px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300">Manual review required</span>
              </div>
              <div className="mb-5 p-3 rounded-xl border border-amber-500/20 bg-amber-500/5 text-xs text-amber-200">
                {execResult.safetyNotice || "No emails, payments, refunds, or customer order changes will be performed automatically. Review and approve each step before taking action."}
              </div>

              {execResult.phases && execResult.phases.length > 0 && (
                <div className="space-y-4 mb-5">
                  {execResult.phases.map((ph, i) => (
                    <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/5">
                      <p className="text-sm font-semibold text-white">{ph.name}</p>
                      {ph.goal && <p className="text-xs text-slate-400 mt-1">{ph.goal}</p>}
                      {ph.tasks && ph.tasks.length > 0 && (
                        <div className="mt-3 space-y-3">
                          {ph.tasks.map((t, j) => (
                            <div key={j} className="pl-3 border-l-2 border-cyan-500/30">
                              <p className="text-sm text-slate-200 font-medium">{t.title} <span className="text-[10px] text-slate-500 uppercase ml-1">merchant • manual • review</span></p>
                              {t.steps && t.steps.length > 0 && (
                                <ul className="text-xs text-slate-400 mt-1 space-y-0.5 list-disc list-inside">
                                  {t.steps.slice(0, 6).map((s, k) => <li key={k}>{s}</li>)}
                                </ul>
                              )}
                              {(t.successMetric || t.risk) && (
                                <p className="text-[11px] text-slate-500 mt-1">
                                  {t.successMetric ? <><span className="text-slate-400">Metric:</span> {t.successMetric}</> : null}
                                  {t.successMetric && t.risk ? " · " : null}
                                  {t.risk ? <><span className="text-slate-400">Risk:</span> {t.risk}</> : null}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {execResult.approvalsNeeded && execResult.approvalsNeeded.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs font-medium text-slate-300 mb-2">Approvals needed (before taking action)</p>
                  <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                    {execResult.approvalsNeeded.map((a, i) => <li key={i}>{a}</li>)}
                  </ul>
                </div>
              )}

              {execResult.metricsToTrack && execResult.metricsToTrack.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-slate-300 mb-2">Metrics to track</p>
                  <div className="flex flex-wrap gap-2">
                    {execResult.metricsToTrack.map((m, i) => (
                      <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">{m}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

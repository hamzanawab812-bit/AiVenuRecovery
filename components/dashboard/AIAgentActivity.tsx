"use client";

import { useEffect, useState } from "react";

type Agent = { name?: string; description?: string; status?: string; finding?: string };

const DEFAULT_AGENTS: Agent[] = [
  { name: "Data Agent", description: "Awaiting analysis of store data", status: "idle" },
  { name: "Risk Agent", description: "Awaiting revenue risk signals", status: "idle" },
  { name: "Root Cause Agent", description: "Awaiting investigation", status: "idle" },
  { name: "Action Agent", description: "Awaiting recovery recommendations", status: "idle" },
];

function statusStyle(s?: string) {
  const v = (s || "").toLowerCase();
  if (v === "completed" || v === "complete") return { text: "text-emerald-400", dot: "bg-emerald-400" };
  if (v === "ready") return { text: "text-cyan-400", dot: "bg-cyan-400" };
  if (v === "warning") return { text: "text-amber-400", dot: "bg-amber-400" };
  if (v === "running") return { text: "text-cyan-400", dot: "bg-cyan-400 animate-pulse" };
  return { text: "text-slate-400", dot: "bg-slate-500" };
}

export default function AIAgentActivity() {
  const [agents, setAgents] = useState<Agent[]>(DEFAULT_AGENTS);

  useEffect(() => {
    const read = () => {
      try {
        const raw = sessionStorage.getItem("ai_agent_activity");
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) setAgents(parsed);
        }
      } catch {
        /* ignore */
      }
    };
    read();
    const onStorage = () => read();
    window.addEventListener("storage", onStorage);
    // Also poll lightly after mount for same-tab updates (storage event won't fire same-tab)
    const t = setInterval(read, 2000);
    return () => { window.removeEventListener("storage", onStorage); clearInterval(t); };
  }, []);

  return (
    <div className="glow-card p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">AI Agent Activity</h3>
          <p className="text-sm text-slate-400">Results from Groq-powered analysis of your store data</p>
        </div>
      </div>

      <div className="space-y-3">
        {agents.map((agent, idx) => {
          const st = statusStyle(agent.status);
          return (
            <div
              key={agent.name || idx}
              className="flex items-start justify-between gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/20 transition-colors"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-600/10 flex items-center justify-center text-cyan-400 shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.375a2.25 2.25 0 00-2.25-2.25H6.375A2.25 2.25 0 004.125 6.375v10.5a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white">{agent.name}</p>
                  <p className="text-xs text-slate-400">{agent.description}</p>
                  {agent.finding && <p className="text-xs text-slate-300 mt-1 line-clamp-2">{agent.finding}</p>}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-xs font-medium capitalize ${st.text}`}>{agent.status || "idle"}</span>
                <span className={`w-2 h-2 rounded-full ${st.dot}`} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

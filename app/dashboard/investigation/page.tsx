"use client";

import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import Link from "next/link";

const agents = [
  {
    name: "Data Analyst Agent",
    status: "Completed",
    description: "Analyzed orders, products, customers, carts, refunds and conversion data.",
    icon: "data",
  },
  {
    name: "Customer Intelligence Agent",
    status: "Completed",
    description: "Analyzed customer feedback and support conversations.",
    icon: "customer",
  },
  {
    name: "Product Performance Agent",
    status: "Completed",
    description: "Analyzed product and conversion performance.",
    icon: "product",
  },
  {
    name: "Root Cause Agent",
    status: "Completed",
    description: "Identified the most likely cause of the revenue leak.",
    icon: "root",
  },
];

const workflowSteps = [
  "Data Analysis",
  "Customer Analysis",
  "Product Analysis",
  "Root Cause",
];

const agentIcons: Record<string, React.ReactNode> = {
  data: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  ),
  customer: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-3.4-5.847 4.125 4.125 0 00-5.847 3.4 9.337 9.337 0 00-.952 4.121c0 1.066.17 2.105.505 3.088M15 19.128v.003M15 19.128a48.155 48.155 0 01-2.484-.372m0 0A48.156 48.156 0 018.625 17.25m6.375-8.625a48.156 48.156 0 00-2.484-.372m0 0A48.155 48.155 0 018.625 10.5m6.375 8.625a48.156 48.156 0 012.484-.372m0 0A48.155 48.155 0 0115.375 17.25M12 12.75a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  product: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  ),
  root: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  ),
};

export default function InvestigationPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar activeItem="Revenue Problems" />

      <div className="md:ml-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Revenue Leak Investigation</h1>
            <p className="text-sm text-slate-400 mt-1">
              Autonomous AI analysis of detected revenue anomalies
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="glow-card p-6">
              <p className="text-xs text-slate-400 mb-1">Revenue Leak</p>
              <p className="text-xl font-bold text-white">Checkout Abandonment</p>
            </div>
            <div className="glow-card p-6">
              <p className="text-xs text-slate-400 mb-1">Estimated Monthly Revenue Loss</p>
              <p className="text-2xl font-bold text-rose-400">$3,240</p>
            </div>
            <div className="glow-card p-6">
              <p className="text-xs text-slate-400 mb-1">Problem</p>
              <p className="text-sm font-medium text-white">Checkout abandonment increased by 21%.</p>
            </div>
          </div>

          <div className="glow-card p-6 mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Evidence</h3>
            <ul className="space-y-3">
              {[
                "Mobile abandonment increased by 32%",
                "Desktop abandonment increased by 7%",
                "Customers frequently mention shipping cost",
                "Most users drop off at the shipping step",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-6">AI Investigation Workflow</h3>

            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 mb-8">
              {workflowSteps.map((step, i) => (
                <div key={step} className="flex items-center gap-4 w-full lg:w-auto">
                  <div className="flex-1 lg:flex-none">
                    <div className="glow-card px-4 py-3 text-center">
                      <p className="text-sm font-medium text-white">{step}</p>
                    </div>
                  </div>
                  {i < workflowSteps.length - 1 && (
                    <>
                      <div className="hidden lg:flex items-center justify-center w-8 text-slate-500">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                        </svg>
                      </div>
                      <div className="lg:hidden flex items-center justify-center w-full text-slate-500 rotate-90">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                        </svg>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-6">Agent Pipeline</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {agents.map((agent) => (
                <div
                  key={agent.name}
                  className="glow-card p-5 flex items-start gap-4 hover:border-cyan-500/20 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 flex items-center justify-center text-cyan-400 shrink-0">
                    {agentIcons[agent.icon]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-white">{agent.name}</p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(16,185,129,0.5)]" />
                        {agent.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{agent.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glow-card p-6 mb-8 border-cyan-500/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600" />

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.002 4.002 0 01-3.09-3.09L2.25 12l2.846-.813a4.002 4.002 0 013.09-3.09L9 5.25l.813 2.846a4.002 4.002 0 013.09 3.09L15.75 12l-2.846.813a4.002 4.002 0 01-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Root Cause Identified</h3>
                <p className="text-xs text-slate-400">AI-powered analysis complete</p>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-5 border border-white/5">
              <p className="text-sm text-slate-300 leading-relaxed">
                Checkout abandonment is primarily caused by increased shipping costs during the checkout process. 
                Users who encounter shipping fees at the final step are 3x more likely to abandon their cart.
              </p>
            </div>
          </div>

          <div className="glow-card p-6 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-600/10 flex items-center justify-center text-purple-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.002 4.002 0 01-3.09-3.09L2.25 12l2.846-.813a4.002 4.002 0 013.09-3.09L9 5.25l.813 2.846a4.002 4.002 0 013.09 3.09L15.75 12l-2.846.813a4.002 4.002 0 01-3.09 3.09z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">AI Recommendation</h3>
                <p className="text-xs text-slate-400">Suggested recovery action</p>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-5 border border-white/5 mb-6">
              <p className="text-sm text-slate-300 leading-relaxed">
                Test a free-shipping threshold and improve shipping messaging at checkout. 
                Offer transparent shipping costs earlier in the funnel to reduce surprise and build trust.
              </p>
            </div>

            <Link
              href="/dashboard/recovery-plan"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20 inline-flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003 1.008c-.153.154-.247.373-.247.593s.094.439.247.593l1.003 1.008c.424.42.49 1.093.26 1.431l-1.296 2.247a1.125 1.125 0 01-1.37.49l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.212 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.37-.49l-1.295-2.247a1.125 1.125 0 01.26-1.431l1.004-1.008c.152-.154.247-.373.247-.593s-.094-.439-.247-.593l-1.004-1.008a1.125 1.125 0 01-.26-1.431l1.295-2.247a1.125 1.125 0 011.37-.49l1.217.456c.355.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
              </svg>
              Generate Recovery Plan
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

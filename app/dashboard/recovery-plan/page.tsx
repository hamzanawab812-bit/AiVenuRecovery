"use client";

import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import Link from "next/link";

const actions = [
  {
    title: "Introduce a Free Shipping Threshold",
    description:
      "Offer free shipping above a specific order value to reduce checkout abandonment.",
    impact: "Reduce checkout abandonment",
    priority: "High",
    status: "Recommended",
    icon: "shipping",
  },
  {
    title: "Improve Shipping Cost Messaging",
    description:
      "Clearly communicate shipping costs and delivery information earlier in the checkout experience.",
    impact: "Increase checkout completion",
    priority: "High",
    status: "Recommended",
    icon: "messaging",
  },
  {
    title: "Launch Abandoned Cart Recovery Campaign",
    description:
      "Send targeted reminders to customers who abandon their checkout.",
    impact: "Recover abandoned purchases",
    priority: "Medium",
    status: "Recommended",
    icon: "cart",
  },
  {
    title: "Test Checkout Messaging",
    description:
      "Run an A/B test on shipping and checkout messaging to identify the highest-converting version.",
    impact: "Improve conversion rate",
    priority: "Medium",
    status: "Recommended",
    icon: "test",
  },
];

const priorityColors: Record<string, string> = {
  High: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  Medium: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  Low: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
};

const actionIcons: Record<string, React.ReactNode> = {
  shipping: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.125a19.902 19.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0 0h-2.25m2.25 0v-2.25m0 2.25v2.25m3-3.75v2.25m0-2.25v2.25m-9-3.75h13.5M3.375 14.25h17.25" />
    </svg>
  ),
  messaging: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.012z" />
    </svg>
  ),
  cart: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.017 60.017 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
  ),
  test: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.751.153-1.455.436-2.083.825a8.25 8.25 0 00-4.162 4.162c-.39.628-.672 1.332-.825 2.083m0 0a8.25 8.25 0 004.162 4.162c.628.39 1.332.672 2.083.825m0 0v5.714a2.25 2.25 0 01-.659 1.591L5 21.75m14.25 0h-5.714M14.25 3.104c.751.153 1.455.436 2.083.825a8.25 8.25 0 014.162 4.162c.39.628.672 1.332.825 2.083m0 0a8.25 8.25 0 01-4.162 4.162c-.628.39-1.332.672-2.083.825m0 0v5.714a2.25 2.25 0 001.659 1.591L19.5 21.75" />
    </svg>
  ),
};

const executionSteps = [
  "Free Shipping Threshold",
  "Shipping Cost Messaging",
  "Abandoned Cart Campaign",
  "Checkout A/B Test",
];

export default function RecoveryPlanPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar activeItem="AI Insights" />

      <div className="md:ml-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              AI Recovery Plan
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Recommended actions to recover the identified revenue leak.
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
              <p className="text-xs text-slate-400 mb-1">Root Cause</p>
              <p className="text-sm font-medium text-white">
                Increased shipping costs during checkout.
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-6">
              AI-Generated Action Plan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {actions.map((action, index) => (
                <div
                  key={index}
                  className="glow-card p-6 flex flex-col gap-4 hover:border-cyan-500/20 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-600/10 flex items-center justify-center text-cyan-400 shrink-0 border border-cyan-500/20">
                        {actionIcons[action.icon]}
                      </div>
                      <h4 className="text-sm font-semibold text-white leading-tight">
                        {action.title}
                      </h4>
                    </div>
                    <span
                      className={`shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${priorityColors[action.priority]}`}
                    >
                      {action.priority}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {action.description}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">Impact:</span>
                      <span className="text-xs text-cyan-300 font-medium">
                        {action.impact}
                      </span>
                    </div>
                    <span className="text-xs text-emerald-400 font-medium">
                      {action.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="glow-card p-6 border-cyan-500/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600" />
              <p className="text-xs text-slate-400 mb-2">Estimated Revenue Recovery</p>
              <p className="text-3xl font-bold text-white mb-1">
                $2,100 – $3,500{" "}
                <span className="text-sm font-medium text-slate-400">/ month</span>
              </p>
              <p className="text-xs text-slate-500">
                Based on projected impact of recommended actions
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="glow-card p-6 border-purple-500/20 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-blue-600" />
                <p className="text-xs text-slate-400 mb-2">AI Confidence</p>
                <p className="text-3xl font-bold text-white mb-1">87%</p>
                <p className="text-xs text-slate-500">
                  AI certainty based on historical data similarity
                </p>
              </div>

              <div className="glow-card p-6 border-amber-500/20 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-600" />
                <p className="text-xs text-slate-400 mb-2">Recovery Timeline</p>
                <p className="text-3xl font-bold text-white mb-1">7–14 days</p>
                <p className="text-xs text-slate-500">
                  Estimated time to implement actions
                </p>
              </div>
            </div>
          </div>

          <div className="glow-card p-6 mb-8 border-cyan-500/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600" />

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Recommended Execution Order</h3>
                <p className="text-xs text-slate-400">Follow this sequence for maximum recovery impact</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {executionSteps.map((step, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/20 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center text-cyan-300 text-sm font-bold shrink-0 border border-cyan-500/20">
                    {index + 1}
                  </div>
                  <p className="text-sm font-medium text-slate-200">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v8.25A2.25 2.25 0 006 16.5h.75m3 3h.75m-3 0h.75m3 0h.75m-6.75 0h.75m6-3.75v3m-6.75-3v3m6-3v3M3 6.75h16.5M3 6.75v8.25A2.25 2.25 0 005.25 17.25h13.5A2.25 2.25 0 0021 15V6.75"
                />
              </svg>
              Create Execution Plan
            </button>

            <Link
              href="/dashboard/investigation"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:bg-white/10 hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                />
              </svg>
              Back to Investigation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

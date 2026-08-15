"use client";

import { useRouter } from "next/navigation";

export default function RevenueLeakAlert() {
  const router = useRouter();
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
              <h3 className="text-lg font-semibold text-white">Revenue Leak Detected</h3>
              <p className="text-xs text-slate-400">Automatic detection via AI monitoring</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
              <p className="text-xs text-slate-400 mb-1">Estimated Monthly Loss</p>
              <p className="text-2xl font-bold text-rose-400">$3,240</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
              <p className="text-xs text-slate-400 mb-1">Main Cause</p>
              <p className="text-sm font-medium text-white">Checkout abandonment increased 21%</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
              <p className="text-xs text-slate-400 mb-1">Confidence</p>
              <p className="text-2xl font-bold text-white">94%</p>
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-4 border border-white/5">
            <p className="text-xs text-slate-400 mb-2">Evidence</p>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-0.5">•</span>
                Mobile abandonment increased by 21% in the last 7 days
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-0.5">•</span>
                Drop-off occurs primarily at the shipping step
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-0.5">•</span>
                Customer feedback frequently mentions unexpected shipping costs
              </li>
            </ul>
          </div>
        </div>

        <div className="flex lg:flex-col items-center justify-end gap-3">
          <button
            onClick={() => router.push("/dashboard/investigation")}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20 whitespace-nowrap"
          >
            Investigate
          </button>
          <button className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap">
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}

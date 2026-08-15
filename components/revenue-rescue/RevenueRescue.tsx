export default function RevenueRescue() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glow-card p-8 md:p-10 neon-shadow">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                <span className="text-xs font-medium text-rose-300 uppercase tracking-wide">
                  Revenue Leak Detected
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 tracking-tight">
                Example Recovery Plan
              </h2>

              <div className="space-y-6">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">
                    Estimated Monthly Loss
                  </p>
                  <p className="text-3xl font-bold text-rose-400">$3,240</p>
                </div>

                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">
                    Cause
                  </p>
                  <p className="text-sm text-slate-200">
                    Checkout abandonment increased 21% over the last 14 days.
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">
                    Evidence
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-sm text-slate-300">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-cyan-400 flex-shrink-0" />
                      Mobile abandonment increased significantly on iOS Safari
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-300">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-cyan-400 flex-shrink-0" />
                      Customers mention shipping cost in support tickets
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-300">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-cyan-400 flex-shrink-0" />
                      Drop-off occurs at the shipping step
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">
                    Recommended Actions
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-sm text-slate-300">
                      <svg className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      Create free-shipping threshold experiment
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-300">
                      <svg className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      Generate abandoned-cart recovery campaign
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-300">
                      <svg className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      Improve checkout messaging for shipping costs
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-300">
                      <svg className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      Recommend A/B test on shipping page layout
                    </li>
                  </ul>
                </div>
              </div>

              <button className="mt-8 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-base hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/25">
                Launch Recovery Plan
              </button>
            </div>

            <div className="lg:w-80 flex-shrink-0">
              <div className="bg-white/5 rounded-xl p-5 border border-white/5">
                <p className="text-xs text-slate-400 uppercase tracking-wider mb-4">
                  Recovery Forecast
                </p>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-slate-300">Confidence</span>
                      <span className="text-cyan-400 font-medium">87%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"
                        style={{ width: "87%" }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-slate-300">Est. Recovery</span>
                      <span className="text-emerald-400 font-medium">$2,688</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
                        style={{ width: "83%" }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-slate-300">Time to Impact</span>
                      <span className="text-blue-400 font-medium">~7 days</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                        style={{ width: "30%" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

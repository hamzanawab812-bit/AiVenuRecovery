export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-xs font-medium text-cyan-300 tracking-wide uppercase">
                Autonomous AI Revenue Operator
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1]">
              <span className="block text-white">Recover Lost Revenue</span>
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                with Autonomous AI
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 mb-8 leading-relaxed max-w-lg">
              AI-powered agents detect revenue leaks, investigate why they happen,
              and create recovery actions for your online store.
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              <button className="px-6 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-base hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/25 w-full sm:w-auto">
                Rescue My Revenue
              </button>
              <button className="px-6 py-3.5 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-base hover:bg-white/10 transition-colors w-full sm:w-auto">
                See How It Works
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="glow-card p-5 neon-shadow">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">
                    Total Revenue Recovered
                  </p>
                  <p className="text-3xl font-bold text-white">$2,847,392</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-cyan-400 font-medium">+23.5%</p>
                  <p className="text-xs text-slate-400">vs last month</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                <div className="bg-white/5 rounded-lg p-3 border border-white/5">
                  <p className="text-xs text-slate-400 mb-1">Conversion Rate</p>
                  <p className="text-lg font-semibold text-white">4.28%</p>
                  <p className="text-xs text-emerald-400">+0.4%</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3 border border-white/5">
                  <p className="text-xs text-slate-400 mb-1">Abandoned Cart</p>
                  <p className="text-lg font-semibold text-white">1,284</p>
                  <p className="text-xs text-rose-400">+12%</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3 border border-white/5">
                  <p className="text-xs text-slate-400 mb-1">Revenue Leak</p>
                  <p className="text-lg font-semibold text-cyan-300">$3,240</p>
                  <p className="text-xs text-cyan-400">Detected</p>
                </div>
              </div>

              <div className="bg-white/5 rounded-lg p-4 border border-white/5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">AI Agent Active</p>
                    <p className="text-xs text-slate-400">Monitoring 3,492 sessions</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span className="text-slate-300">Root cause identified: checkout abandonment</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    <span className="text-slate-300">Recovery plan generated — awaiting approval</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

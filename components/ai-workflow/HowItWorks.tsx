const workflowSteps = [
  {
    label: "Store Data",
    description: "Orders, sessions, traffic, campaigns",
  },
  {
    label: "Data Agent",
    description: "Ingests and normalizes store signals",
  },
  {
    label: "Customer Intelligence Agent",
    description: "Segments users and predicts intent",
  },
  {
    label: "Root Cause Agent",
    description: "Identifies why revenue is leaking",
  },
  {
    label: "Action Agent",
    description: "Generates recovery plans and experiments",
  },
  {
    label: "Execution Agent",
    description: "Launches campaigns and optimizes outcomes",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            How It Works
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-300">
            A coordinated pipeline of AI agents that transform raw store data
            into recovered revenue.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 -translate-y-1/2 h-px bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {workflowSteps.map((step, i) => (
              <div key={i} className="relative">
                <div className="glow-card p-5 text-center h-full hover:border-cyan-500/30 transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-500/20">
                    <span className="text-sm font-bold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-2">
                    {step.label}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {i < workflowSteps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 z-10 -translate-y-1/2">
                    <svg
                      className="w-6 h-6 text-cyan-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

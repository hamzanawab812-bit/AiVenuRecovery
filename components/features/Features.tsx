const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    title: "Revenue Monitoring",
    description:
      "Continuously track revenue metrics across all channels to spot anomalies and potential leaks in real time.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
      </svg>
    ),
    title: "AI Investigation",
    description:
      "Autonomous agents investigate revenue drops by analyzing traffic, campaigns, and customer behavior patterns.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
      </svg>
    ),
    title: "Root Cause Detection",
    description:
      "Pinpoint exactly why revenue is leaking — from shipping costs to UX friction — with evidence-backed findings.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-3.4-5.847 4.125 4.125 0 00-5.847 3.4 9.337 9.337 0 00-.952 4.121c0 1.066.17 2.105.505 3.088M15 19.128v.003M15 19.128a48.155 48.155 0 01-2.484-.372m0 0A48.156 48.156 0 018.625 17.25m6.375-8.625a48.156 48.156 0 00-2.484-.372m0 0A48.155 48.155 0 018.625 10.5m6.375 8.625a48.156 48.156 0 012.484-.372m0 0A48.155 48.155 0 0115.375 17.25M12 12.75a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Customer Intelligence",
    description:
      "Understand customer intent, segment at-risk users, and predict which visitors are most likely to convert.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992h4.992m12.03 0h4.992v-4.992M2.985 9.348h4.992v4.992M12 21l-4.5-4.5m4.5 4.5l4.5-4.5" />
      </svg>
    ),
    title: "Automated Recovery",
    description:
      "Generate actionable recovery plans with experiments, campaigns, and messaging tailored to each leak.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
      </svg>
    ),
    title: "AI Agent Execution",
    description:
      "Agents execute approved recovery plans autonomously — running experiments, launching campaigns, and optimizing continuously.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Core Capabilities
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-300">
            A complete autonomous system for detecting, investigating, and
            recovering lost revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="glow-card p-6 hover:border-cyan-500/30 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 flex items-center justify-center mb-4 text-cyan-400 group-hover:text-cyan-300 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                {feature.description}
              </p>
              <a
                href="#"
                className="inline-flex items-center text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                Learn More
                <svg
                  className="w-3.5 h-3.5 ml-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                  />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

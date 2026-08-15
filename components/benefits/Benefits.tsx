const benefits = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
    title: "Higher Revenue",
    description:
      "Recover revenue that would otherwise be lost to abandoned carts, failed transactions, and checkout friction.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h12A2.25 2.25 0 0120.25 6v12a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 6h16.5" />
      </svg>
    ),
    title: "Lower Abandonment",
    description:
      "Reduce cart abandonment with data-backed recovery campaigns tailored to each customer segment.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Faster Investigation",
    description:
      "Cut investigation time from days to minutes with AI agents that automatically analyze store data.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
      </svg>
    ),
    title: "Automated Recovery",
    description:
      "Execute recovery plans automatically — experiments, campaigns, and messaging without manual overhead.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-3.4-5.847 4.125 4.125 0 00-5.847 3.4 9.337 9.337 0 00-.952 4.121c0 1.066.17 2.105.505 3.088M15 19.128v.003M15 19.128a48.155 48.155 0 01-2.484-.372m0 0A48.156 48.156 0 018.625 17.25m6.375-8.625a48.156 48.156 0 00-2.484-.372m0 0A48.155 48.155 0 018.625 10.5m6.375 8.625a48.156 48.156 0 012.484-.372m0 0A48.155 48.155 0 0115.375 17.25M12 12.75a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Better Customer Insights",
    description:
      "Gain deep understanding of customer behavior, intent signals, and friction points across the buyer journey.",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 relative scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Business Benefits
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-300">
            Drive measurable outcomes across every dimension of your e-commerce
            operation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <div
              key={i}
              className="glow-card p-6 hover:border-cyan-500/30 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 flex items-center justify-center mb-4 text-cyan-400">
                {benefit.icon}
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

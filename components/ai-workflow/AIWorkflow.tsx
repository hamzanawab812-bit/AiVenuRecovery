const steps = [
  {
    number: "01",
    title: "Analyze",
    description:
      "Our AI continuously scans your e-commerce data to identify abandoned carts, failed transactions, and revenue leakages across all channels.",
  },
  {
    number: "02",
    title: "Predict",
    description:
      "Machine learning models analyze customer behavior patterns to predict which sessions are most likely to convert and which customers need re-engagement.",
  },
  {
    number: "03",
    title: "Activate",
    description:
      "The AI agent automatically deploys personalized, multi-channel campaigns — email, SMS, push notifications, and retargeting ads — tailored to each customer segment.",
  },
  {
    number: "04",
    title: "Recover",
    description:
      "Track recovered revenue in real-time. Our agent continuously learns and optimizes, improving recovery rates with every interaction.",
  },
];

export default function AIWorkflow() {
  return (
    <section id="workflow" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            How the{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              AI Agent
            </span>{" "}
            Works
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-400">
            A seamless four-step autonomous process that recovers lost revenue
            without manual intervention.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-purple-600/20" />

          {steps.map((step, i) => (
            <div key={i} className="relative">
              <div className="glass-card p-6 h-full hover:border-white/20 transition-all duration-300">
                <div className="text-5xl font-bold bg-gradient-to-r from-purple-600/20 to-blue-600/20 bg-clip-text text-transparent mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 -right-4 z-10">
                  <svg
                    className="w-8 h-8 text-purple-500"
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
    </section>
  );
}

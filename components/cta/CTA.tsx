export default function CTA() {
  return (
    <section className="py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-700 opacity-95" />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/g%3E%3C/svg%3E\")",
            }}
          />

          <div className="relative px-8 py-16 sm:px-16 sm:py-20 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              Don&apos;t Just Find What&apos;s Wrong.
              <br />
              Recover What&apos;s Lost.
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-cyan-50 mb-10">
              Let autonomous AI agents detect leaks, investigate causes, and
              execute recovery plans — while you focus on growing your business.
            </p>
            <button className="px-8 py-4 rounded-full bg-white text-cyan-700 font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg">
              Rescue My Revenue
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

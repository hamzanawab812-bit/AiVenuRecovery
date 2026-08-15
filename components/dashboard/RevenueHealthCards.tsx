const metrics = [
  {
    label: "Total Revenue",
    value: "$128,450",
    change: "+12.4%",
    trend: "up",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.882 3.07.882 4.242 0l.879-.659M7.5 15.75V18m0-2.25V9m9 6.75V18m0-2.25V9" />
      </svg>
    ),
  },
  {
    label: "Conversion Rate",
    value: "3.84%",
    change: "+0.6%",
    trend: "up",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-3.75-.625m3.75.625v3.75" />
      </svg>
    ),
  },
  {
    label: "Abandoned Carts",
    value: "1,284",
    change: "-8.2%",
    trend: "down",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
      </svg>
    ),
  },
  {
    label: "Refund Rate",
    value: "2.1%",
    change: "-0.4%",
    trend: "down",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992h4.992m12.03 0h4.992v-4.992M2.985 9.348h4.992v4.992M12 21l-4.5-4.5m4.5 4.5l4.5-4.5" />
      </svg>
    ),
  },
  {
    label: "Repeat Purchases",
    value: "34.6%",
    change: "+5.2%",
    trend: "up",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
];

export default function RevenueHealthCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="glow-card p-5 flex flex-col gap-3 hover:border-cyan-500/20 transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              {metric.label}
            </span>
            <div className="text-slate-500">{metric.icon}</div>
          </div>
          <div className="text-2xl font-bold text-white">{metric.value}</div>
          <div className="flex items-center gap-1.5">
            <span
              className={`text-xs font-medium ${
                metric.trend === "up" ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {metric.change}
            </span>
            <span className="text-xs text-slate-500">vs last month</span>
          </div>
        </div>
      ))}
    </div>
  );
}

const agents = [
  {
    name: "Data Agent",
    description: "Analyzed store data",
    status: "Completed",
    statusColor: "text-emerald-400",
    dotColor: "bg-emerald-400",
  },
  {
    name: "Customer Intelligence Agent",
    description: "Analyzed feedback",
    status: "Completed",
    statusColor: "text-emerald-400",
    dotColor: "bg-emerald-400",
  },
  {
    name: "Product Agent",
    description: "Analyzed product performance",
    status: "Completed",
    statusColor: "text-emerald-400",
    dotColor: "bg-emerald-400",
  },
  {
    name: "Root Cause Agent",
    description: "Identified the problem",
    status: "Completed",
    statusColor: "text-emerald-400",
    dotColor: "bg-emerald-400",
  },
  {
    name: "Action Agent",
    description: "Prepared recovery actions",
    status: "Ready",
    statusColor: "text-cyan-400",
    dotColor: "bg-cyan-400",
  },
];

export default function AIAgentActivity() {
  return (
    <div className="glow-card p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">AI Agent Activity</h3>
          <p className="text-sm text-slate-400">Autonomous investigation pipeline</p>
        </div>
        <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors font-medium">
          View All Agents
        </button>
      </div>

      <div className="space-y-3">
        {agents.map((agent) => (
          <div
            key={agent.name}
            className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/20 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-600/10 flex items-center justify-center text-cyan-400">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.375a2.25 2.25 0 00-2.25-2.25H6.375A2.25 2.25 0 004.125 6.375v10.5a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-white">{agent.name}</p>
                <p className="text-xs text-slate-400">{agent.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-xs font-medium ${agent.statusColor}`}>{agent.status}</span>
              <span className={`w-2 h-2 rounded-full ${agent.dotColor}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

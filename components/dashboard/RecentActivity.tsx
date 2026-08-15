const activities = [
  {
    title: "Revenue leak detected",
    description: "Checkout abandonment increased 21% on mobile devices",
    time: "2 hours ago",
    type: "alert",
  },
  {
    title: "Investigation completed",
    description: "Root cause identified: shipping cost surprise at checkout",
    time: "1 hour ago",
    type: "info",
  },
  {
    title: "Recovery plan generated",
    description: "3 recovery actions proposed based on analysis",
    time: "30 minutes ago",
    type: "success",
  },
  {
    title: "Approval required",
    description: "Review and approve the proposed recovery plan",
    time: "Just now",
    type: "warning",
  },
];

const typeStyles: Record<string, { bg: string; text: string; border: string }> = {
  alert: {
    bg: "bg-rose-500/10",
    text: "text-rose-400",
    border: "border-rose-500/20",
  },
  info: {
    bg: "bg-cyan-500/10",
    text: "text-cyan-400",
    border: "border-cyan-500/20",
  },
  success: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    border: "border-emerald-500/20",
  },
  warning: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    border: "border-amber-500/20",
  },
};

export default function RecentActivity() {
  return (
    <div className="glow-card p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
          <p className="text-sm text-slate-400">Latest events from your store</p>
        </div>
        <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors font-medium">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity, i) => {
          const style = typeStyles[activity.type];
          return (
            <div
              key={i}
              className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/20 transition-colors"
            >
              <div className={`w-2 h-2 rounded-full mt-2 ${style.bg.replace('/10', '')}`} style={{ backgroundColor: activity.type === 'alert' ? '#f43f5e' : activity.type === 'info' ? '#06b6d4' : activity.type === 'success' ? '#10b981' : '#f59e0b' }} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white">{activity.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{activity.description}</p>
              </div>
              <span className="text-xs text-slate-500 whitespace-nowrap">{activity.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

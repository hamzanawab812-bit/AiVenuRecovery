"use client";

const data = [
  4200, 4100, 4400, 4300, 4600, 4500, 4800, 4700, 5100, 4900,
  5200, 5100, 5400, 5300, 5600, 5500, 5800, 5700, 5900, 6100,
  6000, 6200, 6400, 6300, 6600, 6500, 6800, 6700, 7000, 6900,
];

const width = 900;
const height = 320;
const padding = { top: 20, right: 20, bottom: 30, left: 50 };
const chartWidth = width - padding.left - padding.right;
const chartHeight = height - padding.top - padding.bottom;

const maxVal = Math.max(...data) * 1.1;
const minVal = Math.min(...data) * 0.9;
const range = maxVal - minVal;

const points = data.map((val, i) => ({
  x: padding.left + (i / (data.length - 1)) * chartWidth,
  y: padding.top + chartHeight - ((val - minVal) / range) * chartHeight,
}));

const pathD = points
  .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
  .join(" ");

const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding.bottom} L ${points[0].x} ${height - padding.bottom} Z`;

const yTicks = 5;
const yTickValues = Array.from({ length: yTicks }, (_, i) => minVal + (range / (yTicks - 1)) * i);

const xLabels = ["Day 1", "Day 8", "Day 15", "Day 22", "Day 30"];

export default function RevenueTrendChart() {
  return (
    <div className="glow-card p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Revenue Trend</h3>
          <p className="text-sm text-slate-400">Daily revenue over the last 30 days</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-cyan-400 rounded-full" />
            Revenue
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 bg-cyan-500/10 rounded" />
            Trend
          </div>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[600px] h-auto">
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>

          {yTickValues.map((tick) => {
            const y = padding.top + chartHeight - ((tick - minVal) / range) * chartHeight;
            return (
              <g key={tick}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={width - padding.right}
                  y2={y}
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth={1}
                />
                <text
                  x={padding.left - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="text-[10px] fill-slate-500"
                >
                  ${Math.round(tick / 1000)}k
                </text>
              </g>
            );
          })}

          <path d={areaD} fill="url(#areaGradient)" />

          <path
            d={pathD}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={3} fill="#06b6d4" stroke="#020617" strokeWidth={2} />
          ))}

          {xLabels.map((label, i) => {
            const x = padding.left + (i / (xLabels.length - 1)) * chartWidth;
            return (
              <text
                key={label}
                x={x}
                y={height - 8}
                textAnchor="middle"
                className="text-[10px] fill-slate-500"
              >
                {label}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

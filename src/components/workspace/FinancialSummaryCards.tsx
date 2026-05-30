import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { FinancialMetrics, MonthlyFinancial } from "../../lib/capital/types";
import { formatPercent, formatUsd } from "../../lib/capital/metrics";

interface MetricCardProps {
  label: string;
  value: string;
  sub?: string;
  signal?: "positive" | "neutral" | "warning";
}

function MetricCard({ label, value, sub, signal = "neutral" }: MetricCardProps) {
  const signalColor =
    signal === "positive"
      ? "border-l-emerald-500"
      : signal === "warning"
      ? "border-l-amber-500"
      : "border-l-slate-300";

  return (
    <div className={`card p-4 border-l-4 ${signalColor}`}>
      <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">{label}</p>
      <p className="text-xl font-bold text-slate-900">{value}</p>
      {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
    </div>
  );
}

function SignalBadge({ value }: { value: string }) {
  const positive = ["strong", "low"].includes(value);
  const warning = ["weak", "high"].includes(value);
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${
        positive
          ? "bg-emerald-100 text-emerald-700"
          : warning
          ? "bg-amber-100 text-amber-700"
          : "bg-slate-100 text-slate-600"
      }`}
    >
      {value.replace(/_/g, " ")}
    </span>
  );
}

interface FinancialSummaryCardsProps {
  metrics: FinancialMetrics;
  monthlyFinancials: MonthlyFinancial[];
}

export function FinancialSummaryCards({ metrics, monthlyFinancials }: FinancialSummaryCardsProps) {
  const chartData = monthlyFinancials.map((m) => ({
    name: m.month,
    Revenue: m.revenueUsd,
    "Net Cash Flow": m.netCashFlowUsd,
  }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <MetricCard
          label="Avg monthly revenue"
          value={formatUsd(metrics.averageMonthlyRevenueUsd)}
          sub={`${metrics.monthsCovered} months covered`}
          signal="positive"
        />
        <MetricCard
          label="Avg net cash flow"
          value={formatUsd(metrics.averageNetCashFlowUsd)}
          signal={metrics.averageNetCashFlowUsd > 0 ? "positive" : "warning"}
        />
        <MetricCard
          label="Lowest net cash flow"
          value={formatUsd(metrics.lowestNetCashFlowUsd)}
          sub="Stress-test floor"
          signal={metrics.lowestNetCashFlowUsd > 0 ? "positive" : "warning"}
        />
        <MetricCard
          label="Revenue growth"
          value={formatPercent(metrics.revenueGrowthPct)}
          sub="First to last month"
          signal={metrics.revenueGrowthPct > 0 ? "positive" : metrics.revenueGrowthPct < -0.1 ? "warning" : "neutral"}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="card p-4">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">Repayment discipline</p>
          <SignalBadge value={metrics.repaymentDiscipline} />
        </div>
        <div className="card p-4">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">Asset utilization</p>
          <SignalBadge value={metrics.assetUtilizationSignal} />
        </div>
        <div className="card p-4">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">Revenue volatility</p>
          <SignalBadge value={metrics.revenueVolatility} />
        </div>
        <MetricCard
          label="Conservative extra capacity"
          value={formatUsd(metrics.conservativeAdditionalPaymentCapacityUsd)}
          sub="Additional payment headroom"
          signal="neutral"
        />
      </div>

      <div className="card p-4">
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">
          Recommended financing structure
        </p>
        <p className="font-semibold text-slate-900 text-sm">{metrics.recommendedFinancingStructure}</p>
      </div>

      {chartData.length > 0 && (
        <div className="card p-4">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-3">
            Revenue vs net cash flow (USD)
          </p>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={chartData}>
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number) => formatUsd(v)} />
              <Area
                type="monotone"
                dataKey="Revenue"
                stroke="#172554"
                fill="#e0e8ff"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="Net Cash Flow"
                stroke="#059669"
                fill="#d1fae5"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

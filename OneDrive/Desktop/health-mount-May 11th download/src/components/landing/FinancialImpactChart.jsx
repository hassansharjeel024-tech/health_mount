import { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, Cell,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";

const fmt = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

// Month-by-month cumulative revenue build-up over 12 months
const cumulativeData = [
  { month: "M1", without: 0, with: 42000 },
  { month: "M2", without: 0, with: 97000 },
  { month: "M3", without: 0, with: 165000 },
  { month: "M4", without: 0, with: 233000 },
  { month: "M5", without: 0, with: 301000 },
  { month: "M6", without: 0, with: 380000 },
  { month: "M7", without: 0, with: 452000 },
  { month: "M8", without: 0, with: 528000 },
  { month: "M9", without: 0, with: 604000 },
  { month: "M10", without: 0, with: 682000 },
  { month: "M11", without: 0, with: 762000 },
  { month: "M12", without: 0, with: 845000 },
];

// Revenue breakdown by stream
const streamData = [
  { name: "Readmission\nSavings", value: 320000, color: "#0F2B46" },
  { name: "TCM\nRevenue", value: 312000, color: "#10B981" },
  { name: "RPM\nRevenue", value: 213000, color: "#34D399" },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-xl shadow-lg p-3 text-sm">
      <p className="font-semibold text-[#0F2B46] mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="font-medium">
          {p.name}: {fmt(p.value)}
        </p>
      ))}
    </div>
  );
};

const StreamTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-xl shadow-lg p-3 text-sm">
      <p className="font-semibold text-[#0F2B46] mb-1">{label}</p>
      <p className="font-medium text-[#10B981]">{fmt(payload[0]?.value)}/yr</p>
    </div>
  );
};

const tabs = ["Cumulative Growth", "Revenue Streams"];

const stats = [
  { icon: TrendingUp, label: "Avg. Annual Uplift", value: "$845K", sub: "per 100-bed hospital" },
  { icon: TrendingDown, label: "Readmission Reduction", value: "10–15%", sub: "within 60 days" },
  { icon: DollarSign, label: "Time to ROI", value: "30–60", sub: "days" },
];

export default function FinancialImpactChart() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-sm font-bold text-[#10B981] uppercase tracking-wider mb-3">Financial Impact</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B46]">
            The Numbers Don't Lie
          </h2>
          <p className="mt-3 text-[#6B7280] text-lg">
            A typical 100-bed hospital sees measurable financial gains within the first 30–60 days of deployment.
          </p>
        </motion.div>

        {/* Stat Cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid sm:grid-cols-3 gap-5 mb-10"
        >
          {stats.map((s, i) => (
            <div key={i} className="bg-[#F5F6F8] rounded-2xl p-6 border border-[#E5E7EB] flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#ECFDF5] flex items-center justify-center shrink-0">
                <s.icon className="w-6 h-6 text-[#10B981]" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold text-[#0F2B46]">{s.value}</p>
                <p className="text-xs text-[#6B7280] mt-0.5">{s.label}</p>
                <p className="text-xs text-[#9CA3AF]">{s.sub}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Chart Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden"
        >
          {/* Tabs */}
          <div className="flex border-b border-[#E5E7EB] px-6 pt-6 gap-1">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`px-4 py-2 text-sm font-semibold rounded-t-lg transition-colors ${
                  activeTab === i
                    ? "bg-[#ECFDF5] text-[#10B981] border border-b-0 border-[#10B981]/20"
                    : "text-[#6B7280] hover:text-[#0F2B46]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-6 lg:p-8">
            {activeTab === 0 && (
              <div>
                <p className="text-sm text-[#6B7280] mb-6">
                  Cumulative financial impact generated over 12 months — combining readmission savings, TCM billing, and RPM revenue for a typical 100-bed hospital.
                </p>
                <ResponsiveContainer width="100%" height={320}>
                  <AreaChart data={cumulativeData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="withGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="with"
                      name="With Health Mount"
                      stroke="#10B981"
                      strokeWidth={3}
                      fill="url(#withGradient)"
                      dot={{ fill: "#10B981", r: 4, strokeWidth: 0 }}
                      activeDot={{ r: 6, fill: "#10B981" }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="mt-4 flex items-center justify-center gap-6 text-xs text-[#6B7280]">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[#10B981] inline-block" />With Health Mount</span>
                  <span className="font-semibold text-[#0F2B46]">Year 1 Total: <span className="text-[#10B981]">$845,000</span></span>
                </div>
              </div>
            )}

            {activeTab === 1 && (
              <div>
                <p className="text-sm text-[#6B7280] mb-6">
                  Annual revenue contribution broken down by service line — showing how each program independently contributes to your bottom line.
                </p>
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={streamData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: "#6B7280" }}
                      interval={0}
                    />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                    <Tooltip content={<StreamTooltip />} />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={100}>
                      {streamData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 flex items-center justify-center gap-6 text-xs text-[#6B7280]">
                  {streamData.map((s) => (
                    <span key={s.name} className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full inline-block" style={{ background: s.color }} />
                      {s.name.replace("\n", " ")}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center text-xs text-[#9CA3AF] mt-5"
        >
          * Estimates based on industry benchmarks for a 100-bed hospital. Actual results vary by facility.
        </motion.p>
      </div>
    </section>
  );
}
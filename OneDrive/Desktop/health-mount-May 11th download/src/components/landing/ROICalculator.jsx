import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Calculator, TrendingDown, DollarSign, Activity, ArrowRight } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const fmt = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

function InputSlider({ label, value, onChange, min, max, step, prefix, suffix }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-[#374151]">{label}</label>
        <span className="text-sm font-bold text-[#10B981] tabular-nums">
          {prefix}{value.toLocaleString()}{suffix}
        </span>
      </div>
      <Slider value={[value]} onValueChange={([v]) => onChange(v)} min={min} max={max} step={step} className="w-full" />
      <div className="flex justify-between text-xs text-[#9CA3AF]">
        <span>{prefix}{min.toLocaleString()}{suffix}</span>
        <span>{prefix}{max.toLocaleString()}{suffix}</span>
      </div>
    </div>
  );
}

function ResultRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-[#9CA3AF]" />
        <span className="text-sm text-[#6B7280]">{label}</span>
      </div>
      <span className="text-sm font-semibold text-[#111827] tabular-nums">{fmt(value)}</span>
    </div>
  );
}

export default function ROICalculator({ onOpenModal }) {
  const [beds, setBeds] = useState(100);
  const [discharges, setDischarges] = useState(400);
  const [readmitRate, setReadmitRate] = useState(15);
  const [costPerReadmit, setCostPerReadmit] = useState(15000);
  const [tcmEligible, setTcmEligible] = useState(30);
  const [rpmEligible, setRpmEligible] = useState(20);

  const results = useMemo(() => {
    const readmissions = discharges * (readmitRate / 100);
    const reduction = readmissions * 0.10;
    const readmissionSavings = reduction * costPerReadmit;
    const tcmRevenue = discharges * (tcmEligible / 100) * 200;
    const rpmRevenue = discharges * (rpmEligible / 100) * 120;
    const totalMonthly = readmissionSavings + tcmRevenue + rpmRevenue;
    const annualized = totalMonthly * 12;
    let roiLabel = "Positive";
    if (annualized > 1500000) roiLabel = "Very High";
    else if (annualized > 800000) roiLabel = "High";
    return { readmissionSavings, tcmRevenue, rpmRevenue, totalMonthly, annualized, roiLabel };
  }, [beds, discharges, readmitRate, costPerReadmit, tcmEligible, rpmEligible]);

  const chartData = [
    { name: "Readmission\nSavings", value: results.readmissionSavings },
    { name: "TCM\nRevenue", value: results.tcmRevenue },
    { name: "RPM\nRevenue", value: results.rpmRevenue },
  ];

  return (
    <section id="calculator" className="py-20 lg:py-28 bg-[#F5F6F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ECFDF5] border border-[#10B981]/20 text-[#10B981] text-xs font-bold uppercase tracking-wider mb-4">
            <Calculator className="w-3.5 h-3.5" />
            Interactive Tool
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B46]">
            Calculate Your <span className="text-[#10B981]">ROI Potential</span>
          </h2>
          <p className="mt-3 text-[#6B7280]">
            Input your hospital's metrics to see estimated monthly and annual financial impact.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 bg-white rounded-2xl p-6 lg:p-8 border border-[#E5E7EB] shadow-sm space-y-7"
          >
            <h3 className="font-display text-lg font-semibold text-[#0F2B46] flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#10B981]" />
              Your Hospital Metrics
            </h3>
            <InputSlider label="Number of Hospital Beds" value={beds} onChange={setBeds} min={25} max={500} step={5} prefix="" suffix="" />
            <InputSlider label="Monthly Discharges" value={discharges} onChange={setDischarges} min={50} max={2000} step={10} prefix="" suffix="" />
            <InputSlider label="Current Readmission Rate" value={readmitRate} onChange={setReadmitRate} min={5} max={30} step={1} prefix="" suffix="%" />
            <InputSlider label="Average Cost per Readmission" value={costPerReadmit} onChange={setCostPerReadmit} min={5000} max={30000} step={1000} prefix="$" suffix="" />
            <InputSlider label="Patients Eligible for TCM" value={tcmEligible} onChange={setTcmEligible} min={10} max={60} step={5} prefix="" suffix="%" />
            <InputSlider label="Patients Eligible for RPM" value={rpmEligible} onChange={setRpmEligible} min={10} max={50} step={5} prefix="" suffix="%" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-sm">
              <h3 className="font-display text-lg font-semibold text-[#0F2B46] mb-5">Monthly Impact</h3>
              <div className="space-y-4">
                <ResultRow icon={TrendingDown} label="Readmission Savings" value={results.readmissionSavings} />
                <ResultRow icon={DollarSign} label="TCM Revenue" value={results.tcmRevenue} />
                <ResultRow icon={DollarSign} label="RPM Revenue" value={results.rpmRevenue} />
                <div className="pt-4 border-t border-[#E5E7EB] flex justify-between items-center">
                  <span className="font-display font-bold text-[#0F2B46]">Total Monthly</span>
                  <span className="text-2xl font-display font-bold text-[#10B981]">{fmt(results.totalMonthly)}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#0F2B46] rounded-2xl p-6 text-white">
              <p className="text-sm text-white/50 mb-1">Annualized Impact</p>
              <p className="text-3xl font-display font-bold">{fmt(results.annualized)}</p>
              <div className="mt-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#10B981]/20 text-[#10B981] text-xs font-bold">
                  {results.roiLabel} ROI
                </span>
                <span className="text-xs text-white/40">in 30–60 days</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-[#E5E7EB] shadow-sm">
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={chartData} barCategoryGap="20%">
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9CA3AF" }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9CA3AF" }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                  <Tooltip formatter={(v) => [fmt(v), "Amount"]} contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 13 }} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    <Cell fill="#0F2B46" />
                    <Cell fill="#10B981" />
                    <Cell fill="#34D399" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <Button
              className="w-full bg-[#10B981] hover:bg-[#0ea472] text-white font-semibold h-12 rounded-xl"
              onClick={() => onOpenModal("strategy_call")}
            >
              Book a Strategy Call
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Calculator, ArrowRight } from "lucide-react";

const formatCurrency = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export default function HeroCalculator({ onOpenModal }) {
  const [discharges, setDischarges] = useState(400);
  const [readmitRate, setReadmitRate] = useState(15);
  const [costPerReadmit, setCostPerReadmit] = useState(15000);

  const results = useMemo(() => {
    const readmissions = discharges * (readmitRate / 100);
    const reduction = readmissions * 0.10;
    const readmissionSavings = reduction * costPerReadmit;
    const tcmRevenue = discharges * 0.30 * 200;
    const rpmRevenue = discharges * 0.20 * 120;
    const totalMonthly = readmissionSavings + tcmRevenue + rpmRevenue;
    const annualized = totalMonthly * 12;
    let roiLabel = "Positive ROI";
    if (annualized > 1500000) roiLabel = "High ROI";
    if (annualized > 2000000) roiLabel = "Very High ROI";
    return { readmissionSavings, tcmRevenue, rpmRevenue, totalMonthly, annualized, roiLabel };
  }, [discharges, readmitRate, costPerReadmit]);

  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-lg p-6 w-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] flex items-center justify-center">
          <Calculator className="w-5 h-5 text-[#10B981]" />
        </div>
        <div>
          <p className="font-display font-bold text-[#0F2B46] text-base">ROI Calculator</p>
          <p className="text-xs text-[#6B7280]">Adjust sliders to see your potential</p>
        </div>
      </div>

      {/* Sliders */}
      <div className="space-y-5 mb-6">
        <SliderRow
          label="Monthly Discharges"
          value={discharges}
          onChange={setDischarges}
          min={50}
          max={2000}
          step={10}
          display={discharges.toLocaleString()}
        />
        <SliderRow
          label="Current Readmission Rate"
          value={readmitRate}
          onChange={setReadmitRate}
          min={5}
          max={30}
          step={1}
          display={`${readmitRate}%`}
        />
        <SliderRow
          label="Cost per Readmission"
          value={costPerReadmit}
          onChange={setCostPerReadmit}
          min={5000}
          max={30000}
          step={1000}
          display={`$${(costPerReadmit / 1000).toFixed(0)}K`}
          displayFull={formatCurrency(costPerReadmit)}
        />
      </div>

      {/* Results breakdown */}
      <div className="bg-[#F9FAFB] rounded-xl p-4 mb-4 space-y-2">
        <ResultLine label="Readmission Savings" value={results.readmissionSavings} />
        <ResultLine label="TCM Revenue" value={results.tcmRevenue} />
        <ResultLine label="RPM Revenue" value={results.rpmRevenue} />
        <div className="pt-2 border-t border-[#E5E7EB] flex items-center justify-between">
          <span className="font-semibold text-[#0F2B46] text-sm">Monthly Impact</span>
          <span className="font-bold text-[#10B981] text-xl">{formatCurrency(results.totalMonthly)}</span>
        </div>
      </div>

      {/* Annualized */}
      <div className="bg-[#0F2B46] rounded-xl p-4 mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-white/50 mb-0.5">Annualized Impact</p>
          <p className="text-2xl font-display font-bold text-white">{formatCurrency(results.annualized)}</p>
        </div>
        <span className="px-3 py-1.5 rounded-full bg-[#10B981]/20 text-[#10B981] text-xs font-bold">
          {results.roiLabel}
        </span>
      </div>

      <Button
        className="w-full bg-[#10B981] hover:bg-[#0ea472] text-white font-semibold h-11 rounded-xl"
        onClick={() => onOpenModal("strategy_call")}
      >
        Book a Strategy Call
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  );
}

function SliderRow({ label, value, onChange, min, max, step, display, displayFull }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-[#374151]">{label}</span>
        <span className="text-sm font-bold text-[#10B981] tabular-nums">{displayFull || display}</span>
      </div>
      <Slider
        value={[value]}
        onValueChange={([v]) => onChange(v)}
        min={min}
        max={max}
        step={step}
        className="w-full"
      />
    </div>
  );
}

function ResultLine({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-[#6B7280]">{label}</span>
      <span className="text-sm font-semibold text-[#111827] tabular-nums">
        {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value)}
      </span>
    </div>
  );
}
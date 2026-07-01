import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Minus } from "lucide-react";

const rows = [
  {
    feature: "Cost Structure",
    traditional: { type: "bad", text: "High markups, opaque pricing" },
    healthMount: { type: "good", text: "Transparent, performance-aligned fees" },
  },
  {
    feature: "Revenue-Cycle Focus",
    traditional: { type: "bad", text: "None — fill the shift and leave" },
    healthMount: { type: "good", text: "TCM + RPM billing capture built-in" },
  },
  {
    feature: "Readmission Management",
    traditional: { type: "neutral", text: "Not included" },
    healthMount: { type: "good", text: "Structured 30-day post-discharge programs" },
  },
  {
    feature: "CMS Compliance Support",
    traditional: { type: "bad", text: "Physician only, no guidance" },
    healthMount: { type: "good", text: "Full CMS-aligned workflow support" },
  },
  {
    feature: "ROI Reporting",
    traditional: { type: "bad", text: "No tracking or reporting" },
    healthMount: { type: "good", text: "Monthly ROI dashboards & outcome metrics" },
  },
  {
    feature: "Ongoing Optimization",
    traditional: { type: "neutral", text: "Reactive placements only" },
    healthMount: { type: "good", text: "Continuous performance refinement" },
  },
  {
    feature: "Remote Patient Monitoring",
    traditional: { type: "bad", text: "Not offered" },
    healthMount: { type: "good", text: "$120/patient/month revenue stream" },
  },
  {
    feature: "HSAT (Home Sleep Apnea Test)",
    traditional: { type: "bad", text: "Not offered" },
    healthMount: { type: "good", text: "CMS-reimbursable diagnostics, ~$300/test" },
  },
];

function Cell({ data }) {
  if (data.type === "good") {
    return (
      <div className="flex items-start gap-2">
        <CheckCircle2 className="w-4 h-4 text-[#10B981] mt-0.5 shrink-0" />
        <span className="text-sm text-[#374151] font-medium">{data.text}</span>
      </div>
    );
  }
  if (data.type === "bad") {
    return (
      <div className="flex items-start gap-2">
        <XCircle className="w-4 h-4 text-[#EF4444] mt-0.5 shrink-0" />
        <span className="text-sm text-[#9CA3AF]">{data.text}</span>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-2">
      <Minus className="w-4 h-4 text-[#D1D5DB] mt-0.5 shrink-0" />
      <span className="text-sm text-[#9CA3AF]">{data.text}</span>
    </div>
  );
}

export default function WhyHealthMount() {
  return (
    <section className="py-20 lg:py-28 bg-[#F5F6F8]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-sm font-bold text-[#10B981] uppercase tracking-wider mb-3">Why Health Mount</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B46]">
            Not All Locum Agencies Are{" "}
            <span className="text-[#10B981]">Created Equal</span>
          </h2>
          <p className="mt-3 text-[#6B7280] text-lg">
            Most agencies fill a shift. We build a revenue strategy.
          </p>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-sm"
        >
          {/* Column Headers */}
          <div className="grid grid-cols-3 bg-[#0F2B46]">
            <div className="px-5 py-4 text-xs font-bold text-white/40 uppercase tracking-wider">
              Feature
            </div>
            <div className="px-5 py-4 text-xs font-bold text-white/40 uppercase tracking-wider border-l border-white/10">
              Traditional Agencies
            </div>
            <div className="px-5 py-4 border-l border-[#10B981]/30 bg-[#10B981]/10">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#10B981] uppercase tracking-wider">Health Mount</span>
                <span className="px-1.5 py-0.5 rounded-full bg-[#10B981] text-white text-[10px] font-bold">
                  ✓ Better
                </span>
              </div>
            </div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <motion.div
              key={row.feature}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`grid grid-cols-3 border-t border-[#E5E7EB] ${
                i % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
              }`}
            >
              <div className="px-5 py-4">
                <span className="text-sm font-semibold text-[#0F2B46]">{row.feature}</span>
              </div>
              <div className="px-5 py-4 border-l border-[#E5E7EB]">
                <Cell data={row.traditional} />
              </div>
              <div className="px-5 py-4 border-l border-[#10B981]/20 bg-[#ECFDF5]/40">
                <Cell data={row.healthMount} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-xs text-[#9CA3AF] mt-5"
        >
          Based on industry surveys and Health Mount client outcomes. Individual results may vary.
        </motion.p>
      </div>
    </section>
  );
}
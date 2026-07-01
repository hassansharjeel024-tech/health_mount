import { motion } from "framer-motion";
import { Stethoscope, HeartPulse, Wifi, Moon } from "lucide-react";

const cards = [
  {
    icon: Stethoscope,
    title: "Hospital & ER Locums",
    description: "Board-certified hospitalists and emergency physicians who integrate seamlessly with your team — not just fill a slot.",
    metric: "48hr",
    metricLabel: "avg. deployment",
  },
  {
    icon: HeartPulse,
    title: "Transition Care Management",
    description: "Structured post-discharge workflows that capture TCM billing codes and reduce 30-day readmissions systematically.",
    metric: "$200",
    metricLabel: "per TCM encounter",
  },
  {
    icon: Wifi,
    title: "Remote Patient Monitoring",
    description: "CMS-compliant RPM programs layered onto your existing patient population — generating new monthly revenue per patient.",
    metric: "$120",
    metricLabel: "per RPM patient/mo",
  },
  {
    icon: Moon,
    title: "HSAT",
    description: "Home Sleep Apnea Testing — convenient, CMS-reimbursable diagnostics that expand patient access and generate new revenue without added facility overhead.",
    metric: "~$300",
    metricLabel: "per test reimbursed",
  },
];

export default function DifferentiationSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#F5F6F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-bold text-[#10B981] uppercase tracking-wider mb-3">Our Approach</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B46]">
            We Don't Just Staff — <span className="text-[#10B981]">We Optimize</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white rounded-2xl p-8 border border-[#E5E7EB] shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#ECFDF5] flex items-center justify-center mb-6">
                <card.icon className="w-7 h-7 text-[#10B981]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0F2B46] mb-3">{card.title}</h3>
              <p className="text-sm text-[#6B7280] leading-relaxed mb-6">{card.description}</p>
              <div className="pt-4 border-t border-[#E5E7EB]">
                <span className="text-2xl font-bold text-[#10B981]">{card.metric}</span>
                <span className="text-xs text-[#9CA3AF] ml-2">{card.metricLabel}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 text-center text-xl font-display font-semibold text-[#0F2B46]"
        >
          We turn staffing into{" "}
          <span className="text-[#10B981] underline decoration-[#10B981]/30 underline-offset-4">
            financial performance
          </span>.
        </motion.p>
      </div>
    </section>
  );
}
import { motion } from "framer-motion";
import { AlertTriangle, TrendingUp, FileX, EyeOff } from "lucide-react";

const problems = [
  {
    icon: TrendingUp,
    title: "High Staffing Spend",
    description: "Premium locum rates eating into already-thin margins without generating additional revenue streams.",
  },
  {
    icon: AlertTriangle,
    title: "Readmission Penalties",
    description: "CMS penalties for excess readmissions costing hundreds of thousands annually — with no strategy to mitigate.",
  },
  {
    icon: FileX,
    title: "Missed TCM Billing",
    description: "Transition Care Management codes going unbilled because there's no structured post-discharge workflow.",
  },
  {
    icon: EyeOff,
    title: "No Post-Discharge Visibility",
    description: "Patients leave and disappear. No monitoring, no follow-up, no revenue capture — just risk.",
  },
];

export default function ProblemSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-bold text-[#10B981] uppercase tracking-wider mb-3">
            The Hidden Cost Problem
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B46]">
            Locums Are Costing More Than You Think
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, i) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#F5F6F8] rounded-2xl p-6 border border-[#E5E7EB]"
            >
              <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-4">
                <problem.icon className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#0F2B46] mb-2">
                {problem.title}
              </h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">{problem.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="inline-block text-lg font-semibold text-[#0F2B46] bg-[#F5F6F8] px-8 py-4 rounded-2xl border border-[#E5E7EB]">
            "You're not just filling gaps —{" "}
            <span className="text-red-500">you're losing revenue.</span>"
          </p>
        </motion.div>
      </div>
    </section>
  );
}
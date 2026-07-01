import { motion } from "framer-motion";
import { Search, Rocket, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Assess",
    description: "We analyze your staffing gaps, readmission patterns, and missed billing opportunities to build a custom performance plan.",
  },
  {
    icon: Rocket,
    number: "02",
    title: "Deploy",
    description: "We place board-certified physicians and activate TCM + RPM programs integrated with your existing workflows.",
  },
  {
    icon: BarChart3,
    number: "03",
    title: "Optimize",
    description: "We continuously track ROI, clinical outcomes, and revenue metrics — refining performance month over month.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-bold text-[#10B981] uppercase tracking-wider mb-3">Simple Process</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B46]">How It Works</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 relative">
          <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-px bg-gradient-to-r from-transparent via-[#E5E7EB] to-transparent" />
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="text-center relative"
            >
              <div className="relative inline-flex mb-6">
                <div className="w-16 h-16 rounded-2xl bg-[#ECFDF5] flex items-center justify-center">
                  <step.icon className="w-7 h-7 text-[#10B981]" />
                </div>
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#0F2B46] text-white text-xs font-bold flex items-center justify-center">
                  {step.number}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#0F2B46] mb-3">{step.title}</h3>
              <p className="text-sm text-[#6B7280] leading-relaxed max-w-xs mx-auto">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
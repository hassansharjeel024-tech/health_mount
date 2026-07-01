import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TrendingDown, TrendingUp, ArrowRight } from "lucide-react";

const metrics = [
  { icon: TrendingDown, direction: "↓", label: "Readmissions", value: "8–15%" },
  { icon: TrendingUp, direction: "↑", label: "TCM Revenue", value: "$40K–$80K", subLabel: "/month" },
  { icon: TrendingUp, direction: "↑", label: "RPM Revenue", value: "$20K–$60K", subLabel: "/month" },
];

export default function ROISection() {
  return (
    <section className="py-20 lg:py-28 bg-[#0F2B46] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.12),_transparent_60%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-bold text-[#10B981] uppercase tracking-wider mb-3">Proven Results</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            What ROI Actually Looks Like
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white/5 rounded-2xl p-8 border border-white/10 text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-[#10B981]/20 flex items-center justify-center mx-auto mb-4">
                <m.icon className="w-6 h-6 text-[#10B981]" />
              </div>
              <p className="text-sm text-white/50 mb-2">{m.label}</p>
              <p className="text-4xl lg:text-5xl font-display font-bold text-white">
                <span className="text-[#10B981]">{m.direction}</span> {m.value}
              </p>
              {m.subLabel && <p className="text-sm text-white/40 mt-1">{m.subLabel}</p>}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center space-y-6"
        >
          <div className="inline-block bg-[#10B981]/15 rounded-2xl px-10 py-5 border border-[#10B981]/30">
            <p className="text-2xl sm:text-3xl font-display font-bold text-white">
              Net Positive ROI in <span className="text-[#10B981]">30–60 days</span>
            </p>
          </div>
          <div>
            <Button
              size="lg"
              className="bg-[#10B981] hover:bg-[#0ea472] text-white text-base font-semibold px-8 h-12 rounded-xl"
              onClick={() => document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" })}
            >
              Calculate Your ROI
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
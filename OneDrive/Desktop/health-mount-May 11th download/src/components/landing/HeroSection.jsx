import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingDown, DollarSign, Heart, Zap } from "lucide-react";
import { motion } from "framer-motion";
import HeroCalculator from "./HeroCalculator";

const bullets = [
  { icon: TrendingDown, text: "Reduce readmissions" },
  { icon: DollarSign, text: "Capture missed CMS reimbursements" },
  { icon: Heart, text: "Improve patient outcomes" },
  { icon: Zap, text: "Positive ROI in 30–60 days" },
];

export default function HeroSection({ onOpenModal }) {
  return (
    <section className="pt-24 pb-16 lg:pt-28 lg:pb-24 bg-[#F5F6F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ECFDF5] border border-[#10B981]/20 text-[#10B981] text-xs font-bold tracking-widest uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              Healthcare Performance Optimization
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.1] tracking-tight text-[#0F2B46]">
              Your Locums Should{" "}
              <span className="text-[#10B981]">Generate Revenue</span>{" "}
              — Not Just Fill Shifts
            </h1>

            <p className="mt-5 text-lg text-[#6B7280] leading-relaxed max-w-xl">
              Health Mount delivers hospitalists and ER physicians paired with transition care and remote patient monitoring (RPM) — turning staffing gaps into measurable financial and clinical gains.
            </p>

            <ul className="mt-7 space-y-3">
              {bullets.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#ECFDF5] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#10B981]" />
                  </div>
                  <span className="text-sm font-medium text-[#374151]">{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                className="bg-[#10B981] hover:bg-[#0ea472] text-white text-base font-semibold px-7 h-12 rounded-xl shadow-md shadow-[#10B981]/20"
                onClick={() => onOpenModal("roi_model")}
              >
                Get Your ROI Model
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base font-medium px-7 h-12 rounded-xl border-2 border-[#D1D5DB] text-[#374151] hover:bg-white"
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
              >
                See How It Works
              </Button>
            </div>
          </motion.div>

          {/* Right: ROI Calculator */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <HeroCalculator onOpenModal={onOpenModal} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
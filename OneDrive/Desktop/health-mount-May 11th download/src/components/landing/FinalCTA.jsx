import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

export default function FinalCTA({ onOpenModal }) {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-[#0F2B46] rounded-3xl p-10 lg:p-16 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.12),_transparent_60%)]" />
          <div className="relative">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Stop Treating Locums as a{" "}
              <span className="text-[#10B981]">Cost Center</span>
            </h2>
            <p className="text-lg text-white/60 max-w-xl mx-auto mb-10">
              See how Health Mount can transform your staffing spend into a measurable revenue stream — in as little as 30 days.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-[#10B981] hover:bg-[#0ea472] text-white text-base font-semibold px-8 h-12 rounded-xl"
                onClick={() => onOpenModal("roi_model")}
              >
                Get Your ROI Model
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 hover:text-white text-base font-medium px-8 h-12 rounded-xl"
                onClick={() => onOpenModal("strategy_call")}
              >
                <Phone className="w-4 h-4 mr-2" />
                Book a Strategy Call
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
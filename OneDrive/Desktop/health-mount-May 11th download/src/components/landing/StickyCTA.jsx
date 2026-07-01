import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function StickyCTA({ onOpenModal }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-[#E5E7EB] py-3 px-4 lg:px-8 shadow-lg"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <p className="hidden sm:block text-sm font-medium text-[#374151]">
              Ready to turn locums into a revenue engine?
            </p>
            <Button
              className="bg-[#10B981] hover:bg-[#0ea472] text-white font-semibold px-6 h-10 rounded-xl ml-auto"
              onClick={() => onOpenModal("roi_model")}
            >
              Get Your ROI Model
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
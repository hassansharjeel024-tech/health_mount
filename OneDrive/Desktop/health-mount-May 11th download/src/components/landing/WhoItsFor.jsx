import { motion } from "framer-motion";
import { Building2, TreePine, Network, PiggyBank } from "lucide-react";

const audiences = [
  {
    icon: Building2,
    title: "Community Hospitals",
    description: "250-bed and under facilities looking to maximize reimbursement while maintaining quality care standards.",
  },
  {
    icon: TreePine,
    title: "Rural Hospitals",
    description: "Critical access and rural hospitals needing physician coverage paired with sustainable revenue strategies.",
  },
  {
    icon: Network,
    title: "Health Systems",
    description: "Multi-facility networks seeking standardized performance optimization across all sites.",
  },
  {
    icon: PiggyBank,
    title: "CFOs Focused on Margins",
    description: "Financial leaders who want locums that generate measurable ROI — not just fill schedule gaps.",
  },
];

export default function WhoItsFor() {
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
          <p className="text-sm font-bold text-[#10B981] uppercase tracking-wider mb-3">Built For You</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B46]">Who It's For</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((aud, i) => (
            <motion.div
              key={aud.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#F5F6F8] flex items-center justify-center mx-auto mb-4">
                <aud.icon className="w-7 h-7 text-[#0F2B46]" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#0F2B46] mb-2">{aud.title}</h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">{aud.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
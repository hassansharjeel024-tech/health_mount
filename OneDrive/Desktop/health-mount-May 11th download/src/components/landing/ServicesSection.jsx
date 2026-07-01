import { motion } from "framer-motion";
import { Stethoscope, Siren, HeartPulse, Moon } from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "Hospital Medicine Locums",
    description: "Board-certified hospitalists who deliver consistent, high-quality inpatient care while integrating with your facility's protocols and EMR systems.",
    features: ["24/7 coverage", "EMR integration", "Quality metrics tracking"],
  },
  {
    icon: Siren,
    title: "Emergency Medicine Locums",
    description: "Experienced ER physicians ready to deploy rapidly, maintaining throughput standards and reducing left-without-being-seen rates.",
    features: ["Rapid deployment", "Throughput optimization", "LWBS reduction"],
  },
  {
    icon: HeartPulse,
    title: "Transition Care + RPM Layer",
    description: "The revenue-generating layer that transforms locums from a cost center. Structured post-discharge management and continuous remote monitoring.",
    features: ["CMS-compliant billing", "30-day follow-up", "Real-time monitoring"],
  },
  {
    icon: Moon,
    title: "HSAT (Home Sleep Apnea Test)",
    description: "Convenient, CMS-reimbursable home sleep testing that expands your diagnostic reach, improves patient access, and generates new revenue without added facility burden.",
    features: ["CMS-compliant billing", "Patient-friendly testing", "Revenue generation"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F5F6F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-bold text-[#10B981] uppercase tracking-wider mb-3">What We Deliver</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B46]">Our Services</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white rounded-2xl p-8 border border-[#E5E7EB] shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#ECFDF5] flex items-center justify-center mb-6">
                <svc.icon className="w-7 h-7 text-[#10B981]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0F2B46] mb-3">{svc.title}</h3>
              <p className="text-sm text-[#6B7280] leading-relaxed mb-6 flex-1">{svc.description}</p>
              <ul className="space-y-2">
                {svc.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#374151]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
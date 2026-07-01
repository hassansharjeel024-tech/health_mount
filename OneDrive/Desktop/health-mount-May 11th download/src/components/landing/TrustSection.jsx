import { motion } from "framer-motion";
import { ShieldCheck, Lock, Award } from "lucide-react";

const trustItems = [
  {
    icon: ShieldCheck,
    title: "CMS-Aligned Workflows",
    description: "Every process follows CMS guidelines for billing, documentation, and care management — ensuring full compliance and maximum reimbursement.",
  },
  {
    icon: Lock,
    title: "HIPAA-Compliant Systems",
    description: "All patient data, RPM feeds, and communications are processed through HIPAA-compliant, enterprise-grade infrastructure.",
  },
  {
    icon: Award,
    title: "Experienced Physicians",
    description: "Board-certified hospitalists and emergency physicians with proven track records in high-volume hospital settings.",
  },
];

export default function TrustSection() {
  return (
    <section id="trust" className="py-20 lg:py-28 bg-[#F5F6F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-bold text-[#10B981] uppercase tracking-wider mb-3">Trust & Compliance</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B46]">Built on Trust</h2>
        </motion.div>

        {/* Member Association Logos */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-10 mb-16 pb-14 border-b border-[#E5E7EB]"
        >
          <p className="w-full text-center text-xs font-bold text-[#9CA3AF] uppercase tracking-widest mb-2">
            Proud Member Of
          </p>
          {/* NALTO */}
          <a
            href="https://www.nalto.org"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity border-2 border-[#1a3f6f] rounded-lg px-5 py-3 bg-white shadow-sm"
            title="NALTO — National Association of Locum Tenens Organizations"
          >
            <img
              src="https://nalto.memberclicks.net/assets/LOGOSUITE/NALTO%20Member%20Logo%20-%20Active.png"
              alt="NALTO Active Member — National Association of Locum Tenens Organizations"
              className="h-14 w-auto object-contain"
            />
          </a>
          {/* NAPR */}
          <a
            href="https://www.napr.org"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity"
            title="NAPR — National Association of Physician Recruiters"
          >
            <div className="flex flex-col items-center justify-center border-2 border-[#1a3f6f] rounded-lg px-5 py-3 bg-white shadow-sm">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-2xl font-display font-black text-[#c8873a] tracking-tight">NAPR</span>
              </div>
              <span className="text-[9px] font-semibold text-[#1a3f6f] uppercase tracking-widest leading-tight text-center">
                National Association of<br />Physician Recruiters
              </span>
              <span className="text-[8px] text-[#c8873a] italic mt-0.5">Integrity in Healthcare Recruiting</span>
            </div>
          </a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="flex gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-[#ECFDF5] flex items-center justify-center shrink-0">
                <item.icon className="w-6 h-6 text-[#10B981]" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0F2B46] mb-2">{item.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
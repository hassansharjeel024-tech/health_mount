import { motion } from "framer-motion";

const team = [
  {
    name: "Dr. Shamsuddin Lalani, MD",
    title: "Co-Founder & CEO",
    description:
      "Board-certified Internal Medicine physician with extensive experience in both inpatient and outpatient medicine. As CEO, Dr. Lalani leads Health Mount's vision of transforming locum staffing into a revenue-generating asset for hospitals.",
    credentials: ["Board Certified — Internal Medicine", "Inpatient & Outpatient Medicine"],
    initials: "SL",
  },
  {
    name: "Dr. Ezmina Lalani, DO MPH",
    title: "Co-Founder & CMO",
    description:
      "Board-certified Internal Medicine physician with 15 years of inpatient and outpatient experience. As CMO, Dr. Ezmina Lalani oversees clinical quality, outcomes strategy, and the design of Health Mount's TCM and RPM programs.",
    credentials: ["Board Certified — Internal Medicine", "DO, MPH", "15 Years Clinical Experience"],
    initials: "EL",
  },
  {
    name: "Tim Johnson",
    title: "Physician Recruiting",
    description:
      "With over 20 years of locum talent acquisition, Tim has built one of the most effective physician recruiting operations in the industry. He has been with Health Mount for 9 years, leading a dedicated team of four recruiters.",
    credentials: ["20+ Years Recruiting Experience", "9 Years at Health Mount", "Team of 4 Recruiters"],
    initials: "TJ",
  },
  {
    name: "Meenu",
    title: "Director of Revenue Cycle Management and Compliance",
    description:
      "Meenu ensures every billable encounter is captured accurately and compliantly. She oversees the revenue cycle for TCM and RPM programs, ensuring maximum reimbursement and full adherence to CMS billing requirements.",
    credentials: ["Revenue Cycle Management", "CMS Billing Compliance", "TCM & RPM Reimbursement"],
    initials: "M",
  },
  {
    name: "Muneerah Qasim",
    title: "Chief Nursing Officer (CNO)",
    description:
      "A registered nurse with 20 years of frontline bedside clinical experience, Muneerah brings deep patient care expertise to Health Mount's nursing strategy. She oversees care coordination, clinical protocols, and RPM patient engagement.",
    credentials: ["Registered Nurse", "20 Years Bedside Experience", "Clinical Protocols & RPM"],
    initials: "MQ",
  },
];

const avatarColors = [
  "bg-[#0F2B46] text-white",
  "bg-[#10B981] text-white",
  "bg-[#1E4D7B] text-white",
  "bg-[#065F46] text-white",
  "bg-[#0F2B46] text-white",
];

export default function TeamSection() {
  return (
    <section id="team" className="py-20 lg:py-28 bg-[#F5F6F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold text-[#10B981] uppercase tracking-wider mb-3">
            Our Team
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B46]">
            Led by Clinicians. Driven by Results.
          </h2>
          <p className="mt-4 text-[#6B7280]">
            Health Mount's leadership combines decades of clinical experience, operational excellence, and revenue expertise.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shrink-0 ${avatarColors[i]}`}>
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-display font-bold text-[#0F2B46] text-base leading-tight">
                    {member.name}
                  </h3>
                  <p className="text-xs text-[#10B981] font-semibold mt-0.5">{member.title}</p>
                </div>
              </div>
              <p className="text-sm text-[#6B7280] leading-relaxed mb-4">
                {member.description}
              </p>
              <ul className="space-y-1.5">
                {member.credentials.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-xs text-[#374151]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] shrink-0" />
                    {c}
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
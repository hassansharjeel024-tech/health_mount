import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { base44 } from "@/api/base44Client";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";

const INQUIRY_TYPES = [
  "Locum Staffing",
  "Transition Care Management",
  "Remote Patient Monitoring",
  "ROI Assessment",
  "General Inquiry",
];

export default function ConsultationForm() {
  const [form, setForm] = useState({ hospital_name: "", name: "", inquiry_type: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.Lead.create({
      hospital_name: form.hospital_name,
      name: form.name,
      source: "strategy_call",
      email: "",
    });
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="consultation" className="py-20 lg:py-28 bg-[#F5F6F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-bold text-[#10B981] uppercase tracking-wider mb-3">Get Started</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B46] mb-5">
              Request a Consultation
            </h2>
            <p className="text-[#6B7280] text-lg leading-relaxed mb-8">
              Tell us a bit about your facility and what you're looking for. Our team will reach out within one business day to discuss how Health Mount can help.
            </p>
            <ul className="space-y-3">
              {["No obligation, no pressure", "Custom analysis for your facility", "Response within 1 business day"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[#374151]">
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-white rounded-2xl p-8 border border-[#E5E7EB] shadow-sm"
          >
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#ECFDF5] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-[#10B981]" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0F2B46]">We'll be in touch!</h3>
                <p className="text-sm text-[#6B7280]">Expect a response from our team within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="hospital_name">Hospital Name <span className="text-red-500">*</span></Label>
                  <Input
                    id="hospital_name"
                    required
                    value={form.hospital_name}
                    onChange={(e) => setForm({ ...form, hospital_name: e.target.value })}
                    placeholder="Regional Medical Center"
                    className="rounded-xl h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact_name">Contact Name <span className="text-red-500">*</span></Label>
                  <Input
                    id="contact_name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Dr. Jane Smith"
                    className="rounded-xl h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inquiry_type">Inquiry Type <span className="text-red-500">*</span></Label>
                  <select
                    id="inquiry_type"
                    required
                    value={form.inquiry_type}
                    onChange={(e) => setForm({ ...form, inquiry_type: e.target.value })}
                    className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  >
                    <option value="">Select an inquiry type…</option>
                    {INQUIRY_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#10B981] hover:bg-[#0ea472] text-white font-semibold h-11 rounded-xl mt-2"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Submit Request <ArrowRight className="w-4 h-4 ml-1" /></>}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
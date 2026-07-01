import { useState } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { CalendarCheck, Loader2, CheckCircle2 } from "lucide-react";

export default function ScheduleAssessmentForm() {
  const [form, setForm] = useState({ name: "", hospital_name: "", number_of_beds: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await base44.entities.Lead.create({
      name: form.name,
      email: form.email,
      hospital_name: form.hospital_name,
      number_of_beds: Number(form.number_of_beds) || undefined,
      source: "strategy_call",
    });
    await base44.functions.invoke("sendLeadEmail", {
      name: form.name,
      email: form.email,
      hospital_name: form.hospital_name,
      number_of_beds: form.number_of_beds,
      source: "strategy_call",
    });
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="schedule-assessment" className="py-20 lg:py-28 bg-[#0F2B46]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#10B981]/20 mb-5">
            <CalendarCheck className="w-7 h-7 text-[#10B981]" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
            Schedule a Revenue Impact Assessment
          </h2>
          <p className="text-white/60 text-base">
            Tell us about your facility and we'll build a custom projection — no cost, no obligation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-2xl p-8 shadow-xl"
        >
          {submitted ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-14 h-14 text-[#10B981] mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold text-[#0F2B46] mb-2">You're all set!</h3>
              <p className="text-[#6B7280]">
                Our team will reach out within one business day with your customized revenue projection.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-[#374151] mb-1.5">Full Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Dr. Jane Smith"
                    className="w-full px-4 py-3 rounded-lg border border-[#D1D5DB] text-sm text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0052cc]/40 focus:border-[#0052cc] transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#374151] mb-1.5">Email Address *</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="jane@hospital.org"
                    className="w-full px-4 py-3 rounded-lg border border-[#D1D5DB] text-sm text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0052cc]/40 focus:border-[#0052cc] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#374151] mb-1.5">Hospital / Facility Name *</label>
                <input
                  name="hospital_name"
                  value={form.hospital_name}
                  onChange={handleChange}
                  required
                  placeholder="Metro General Hospital"
                  className="w-full px-4 py-3 rounded-lg border border-[#D1D5DB] text-sm text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0052cc]/40 focus:border-[#0052cc] transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#374151] mb-1.5">Number of Beds</label>
                <input
                  name="number_of_beds"
                  type="number"
                  min="1"
                  value={form.number_of_beds}
                  onChange={handleChange}
                  placeholder="e.g. 250"
                  className="w-full px-4 py-3 rounded-lg border border-[#D1D5DB] text-sm text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0052cc]/40 focus:border-[#0052cc] transition"
                />
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-[#10B981] hover:bg-[#0ea472] disabled:opacity-60 text-white font-bold text-base py-4 rounded-xl transition-colors"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Submitting…
                  </>
                ) : (
                  <>
                    <CalendarCheck className="w-5 h-5" />
                    Schedule My Assessment
                  </>
                )}
              </button>

              <p className="text-center text-xs text-[#9CA3AF]">
                No spam. Your information is kept strictly confidential.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Activity, ArrowRight, CheckCircle2, Phone, ChevronRight, Heart, Wifi, Moon, Shield, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay }
});

function SectionLabel({ children }) {
  return (
    <p className="text-sm font-bold text-[#0052cc] uppercase tracking-wider mb-3">
      {children}
    </p>);

}

function WorkflowStep({ number, title, description }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[#0052cc] text-white text-sm font-bold flex items-center justify-center">
        {number}
      </div>
      <div className="pt-1">
        <p className="text-sm font-semibold text-[#0F2B46] mb-0.5">{title}</p>
        <p className="text-sm text-[#6B7280] leading-relaxed">{description}</p>
      </div>
    </div>);

}

function RevenueTable({ rows, note }) {
  return (
    <div className="mt-6 rounded-xl overflow-hidden border border-[#E5E7EB]">
      <div className="grid grid-cols-3 bg-[#0F2B46] text-white text-xs font-bold uppercase tracking-wider">
        <div className="px-4 py-3">CPT / HCPCS</div>
        <div className="px-4 py-3">Description</div>
        <div className="px-4 py-3 text-right">Avg. Reimbursement</div>
      </div>
      {rows.map((row, i) =>
      <div
        key={row.code}
        className={`grid grid-cols-3 border-t border-[#E5E7EB] ${i % 2 === 0 ? "bg-white" : "bg-[#F9FAFB]"}`}>
        
          <div className="px-4 py-3 font-mono text-sm font-semibold text-[#0052cc]">{row.code}</div>
          <div className="px-4 py-3 text-sm text-[#374151]">{row.description}</div>
          <div className="px-4 py-3 text-sm font-bold text-[#10B981] text-right">{row.rate}</div>
        </div>
      )}
      {note &&
      <div className="px-4 py-2.5 bg-[#F0F7FF] border-t border-[#E5E7EB]">
          <p className="text-xs text-[#0052cc]">* {note}</p>
        </div>
      }
    </div>);

}

export default function ClinicalPrograms() {
  return (
    <div className="min-h-screen bg-white font-inter">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#0F2B46] flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-[#0F2B46]">Health Mount</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/job-board" className="text-sm font-medium text-[#6B7280] hover:text-[#0F2B46] transition-colors">
              Locum Assignments
            </Link>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#0052cc] hover:bg-[#0047b3] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
              
              Schedule Assessment
            </a>
          </div>
          <a
            href="#contact"
            className="md:hidden inline-flex items-center gap-2 bg-[#0052cc] hover:bg-[#0047b3] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
            
            Contact
          </a>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-gradient-to-b from-[#F0F7FF] to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp()}>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EBF2FF] border border-[#0052cc]/20 text-[#0052cc] text-xs font-bold uppercase tracking-wider mb-6">
              <Shield className="w-3.5 h-3.5" />
              CMS-Compliant Clinical Programs
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F2B46] leading-tight mb-6">
              Expert Deployment of Transitional Care Management,{" "}
              <span className="text-[#0052cc]">Remote Patient Monitoring</span> &amp; Home Sleep Testing
            </h1>
            <p className="text-lg sm:text-xl text-[#6B7280] leading-relaxed max-w-2xl mx-auto mb-10">Locum-supported clinical programs designed for hospitals and health systems to improve patient outcomes, while improving r

            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#0052cc] hover:bg-[#0047b3] text-white text-base font-semibold px-8 py-4 rounded-xl transition-colors shadow-lg shadow-[#0052cc]/20">
              
              Schedule Revenue Impact Assessment
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div {...fadeUp(0.2)} className="mt-14 flex flex-wrap items-center justify-center gap-8">
            {[
            "HIPAA Compliant",
            "CMS Aligned",
            "Board-Certified Physicians",
            "Nationwide Coverage"].
            map((t) =>
            <div key={t} className="flex items-center gap-2 text-sm text-[#6B7280]">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                {t}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── TCM ── */}
      <section id="tcm" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <motion.div {...fadeUp()}>
              <SectionLabel>Program 1</SectionLabel>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EBF2FF] flex items-center justify-center">
                  <Heart className="w-6 h-6 text-[#0052cc]" />
                </div>
                <h2 className="font-display text-3xl font-bold text-[#0F2B46]">
                  Transitional Care Management
                </h2>
              </div>
              <p className="text-[#6B7280] leading-relaxed mb-8">
                TCM covers a 30-day episode beginning the day after a qualifying discharge from an inpatient hospital, partial hospital, observation, or skilled nursing facility setting. Health Mount deploys board-certified physicians who manage the full continuum — from day-of-discharge contact through the required face-to-face visit — ensuring every billable element is documented and captured.
              </p>
              <div className="space-y-5">
                <WorkflowStep
                  number="1"
                  title="Day 0–2: Discharge Contact"
                  description="Clinical staff make interactive contact with the patient or caregiver within 2 business days of discharge to assess medication reconciliation, follow-up needs, and transition barriers." />
                
                <WorkflowStep
                  number="2"
                  title="Days 3–13: Non-Face-to-Face Services"
                  description="Care coordination activities including medication management, review of test results, referral coordination, and communication with other treating providers are documented systematically." />
                
                <WorkflowStep
                  number="3"
                  title="Day 7 or 14: Face-to-Face Visit"
                  description="A qualifying in-person or telehealth visit is completed within the required window (7 days for 99496, 14 days for 99495), triggering billing upon completion." />
                
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.15)}>
              <div className="bg-[#F9FAFB] rounded-2xl p-6 lg:p-8 border border-[#E5E7EB]">
                <p className="text-sm font-semibold text-[#374151] mb-1">Revenue Opportunity</p>
                <p className="text-xs text-[#9CA3AF] mb-4">2026 CMS National Average (Non-Facility)</p>
                <RevenueTable
                  rows={[
                  {
                    code: "99495",
                    description: "TCM — Moderate complexity, face-to-face within 14 days",
                    rate: "~$171"
                  },
                  {
                    code: "99496",
                    description: "TCM — High complexity, face-to-face within 7 days",
                    rate: "~$237"
                  }]
                  }
                  note="Rates represent national averages. Actual reimbursement varies by payer, geography, and setting." />
                
                <div className="mt-6 p-4 bg-[#EBF2FF] rounded-xl border border-[#0052cc]/15">
                  <p className="text-sm font-semibold text-[#0052cc] mb-1">Health Mount Advantage</p>
                  <p className="text-sm text-[#374151]">
                    For a 300-bed hospital discharging 800 patients/month with 30% TCM eligibility, consistent capture adds <span className="font-bold text-[#0052cc]">$41K–$57K/month</span> in new net revenue.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── RPM ── */}
      <section id="rpm" className="py-20 lg:py-28 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <motion.div {...fadeUp(0.15)} className="lg:order-2">
              <SectionLabel>Program 2</SectionLabel>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EBF2FF] flex items-center justify-center">
                  <Wifi className="w-6 h-6 text-[#0052cc]" />
                </div>
                <h2 className="font-display text-3xl font-bold text-[#0F2B46]">
                  Remote Patient Monitoring
                </h2>
              </div>
              <p className="text-[#6B7280] leading-relaxed mb-8">
                RPM enables continuous physiologic data collection from patients in their home environment. Health Mount layers a fully managed RPM program onto your existing patient population — handling device provisioning, data review, and CMS-compliant monthly billing — creating a recurring revenue stream with minimal facility burden.
              </p>
              <div className="space-y-5">
                {[
                { n: "1", t: "Patient Identification & Enrollment", d: "Eligible chronic disease patients are identified from your EHR and enrolled with consent. Devices ship directly to patients." },
                { n: "2", t: "Device Provisioning & Setup", d: "Bluetooth-connected devices (BP cuff, pulse oximeter, glucometer, scale) are configured and mailed with clear setup instructions." },
                { n: "3", t: "Automated Data Transmission", d: "Patient readings transmit daily to a HIPAA-compliant monitoring platform. Alerts trigger clinical review when values fall outside thresholds." },
                { n: "4", t: "Monthly Clinical Review", d: "Licensed clinical staff spend ≥20 minutes/month per patient reviewing data, adjusting care plans, and documenting for 99457/99458 billing." },
                { n: "5", t: "Ongoing Billing & Reporting", d: "Monthly CPT codes are submitted automatically. You receive a revenue report showing per-patient yield and program ROI." }].
                map((s) =>
                <WorkflowStep key={s.n} number={s.n} title={s.t} description={s.d} />
                )}
              </div>
            </motion.div>

            <motion.div {...fadeUp()} className="lg:order-1">
              <div className="bg-white rounded-2xl p-6 lg:p-8 border border-[#E5E7EB] shadow-sm">
                <p className="text-sm font-semibold text-[#374151] mb-1">Revenue Opportunity</p>
                <p className="text-xs text-[#9CA3AF] mb-4">2026 CMS CPT Codes — Monthly per Patient</p>
                <RevenueTable
                  rows={[
                  { code: "99453", description: "Device setup & patient education (one-time)", rate: "~$19" },
                  { code: "99454", description: "Device supply — 16+ days of data/month", rate: "~$54" },
                  { code: "99457", description: "Remote monitoring — first 20 min clinical staff", rate: "~$51" },
                  { code: "99458", description: "Remote monitoring — additional 20 min", rate: "~$40" }]
                  }
                  note="Monthly yield per enrolled patient: ~$105–$145. Rates represent 2026 CMS national averages." />
                
                <div className="mt-6 p-4 bg-[#EBF2FF] rounded-xl border border-[#0052cc]/15">
                  <p className="text-sm font-semibold text-[#0052cc] mb-1">Scalable Revenue</p>
                  <p className="text-sm text-[#374151]">
                    100 enrolled patients generates approximately{" "}
                    <span className="font-bold text-[#0052cc]">$10,500–$14,500/month</span>{" "}
                    in new recurring revenue with no added facility staff.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── HSAT ── */}
      <section id="hsat" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center max-w-2xl mx-auto mb-14">
            <SectionLabel>Program 3</SectionLabel>
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-[#EBF2FF] flex items-center justify-center">
                <Moon className="w-6 h-6 text-[#0052cc]" />
              </div>
              <h2 className="font-display text-3xl font-bold text-[#0F2B46]">
                Home Sleep Apnea Testing
              </h2>
            </div>
            <p className="text-[#6B7280] leading-relaxed">
              HSAT is a CMS-reimbursable home-based alternative to in-lab polysomnography. Health Mount integrates HSAT into your TCM and RPM workflows, capturing undiagnosed sleep disorders in high-risk post-discharge patients and generating additional diagnostic revenue without requiring lab space or overnight staff.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {[
            { n: "01", t: "Clinical Screening", d: "Hospitalists and TCM physicians screen eligible patients using STOP-BANG or Berlin questionnaire during transitions of care." },
            { n: "02", t: "Order & Device Shipment", d: "A Level III or IV home sleep device is ordered and shipped to the patient. No lab space or overnight personnel required." },
            { n: "03", t: "Remote Interpretation", d: "Board-certified sleep medicine physicians interpret the study and generate a diagnostic report within 48–72 hours." },
            { n: "04", t: "Billing & Follow-Up", d: "CMS codes are submitted. Positive results trigger a follow-up care pathway — CPAP titration or further evaluation." }].
            map((s, i) =>
            <motion.div key={s.n} {...fadeUp(i * 0.1)} className="bg-[#F9FAFB] rounded-2xl p-6 border border-[#E5E7EB]">
                <span className="text-4xl font-display font-bold text-[#0052cc]/15">{s.n}</span>
                <h3 className="font-display text-base font-bold text-[#0F2B46] mt-2 mb-2">{s.t}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{s.d}</p>
              </motion.div>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div {...fadeUp()} className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-sm">
              <p className="text-sm font-semibold text-[#374151] mb-4">Common CPT &amp; HCPCS Codes</p>
              <RevenueTable
                rows={[
                { code: "95800", description: "Home sleep test — unattended, type III device", rate: "~$176" },
                { code: "95801", description: "Minimum recording type — oximetry only", rate: "~$76" },
                { code: "G0398", description: "HSAT — 3 or more channels, type II", rate: "~$195" },
                { code: "G0399", description: "HSAT — 3 or more channels, type III", rate: "~$165" }]
                }
                note="Rates represent CMS national averages. Physician interpretation billed separately under 95806." />
              
            </motion.div>
            <motion.div {...fadeUp(0.15)} className="bg-[#EBF2FF] rounded-2xl p-6 border border-[#0052cc]/15 flex flex-col justify-center">
              <p className="text-sm font-bold text-[#0052cc] uppercase tracking-wider mb-3">TCM + RPM + HSAT Integration</p>
              <p className="text-[#374151] leading-relaxed mb-4">
                HSAT is most powerful when embedded within the TCM episode. A patient discharged with CHF or COPD who screens positive for OSA can complete HSAT during the 30-day window, enabling concurrent billing across all three programs for a single care episode.
              </p>
              <div className="space-y-2">
                {[
                "Single-patient, triple-program billing",
                "No facility overhead required",
                "Improves 30-day readmission outcomes",
                "Addresses CMS value-based care priorities"].
                map((b) =>
                <div key={b} className="flex items-center gap-2 text-sm text-[#374151]">
                    <CheckCircle2 className="w-4 h-4 text-[#0052cc] shrink-0" />
                    {b}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Integrated Care Loop ── */}
      <section className="py-20 lg:py-28 bg-[#0F2B46] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,82,204,0.18),_transparent_60%)]" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <SectionLabel>The Integrated Model</SectionLabel>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              The Integrated Care Loop
            </h2>
            <p className="mt-3 text-white/60 max-w-xl mx-auto">
              Every transition of care becomes an opportunity to capture revenue and improve outcomes across all three programs simultaneously.
            </p>
          </motion.div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-0">
            {[
            { label: "Discharge", sub: "Hospital / SNF / Obs", color: "bg-white/10 border-white/20", text: "text-white" },
            { label: "TCM", sub: "30-Day Episode", color: "bg-[#0052cc] border-[#0052cc]", text: "text-white" },
            { label: "RPM", sub: "Ongoing Monitoring", color: "bg-[#10B981] border-[#10B981]", text: "text-white" },
            { label: "HSAT", sub: "Diagnostic Testing", color: "bg-white/10 border-white/20", text: "text-white" },
            { label: "Optimized\nOutcomes", sub: "Revenue + Quality", color: "bg-[#0052cc]/80 border-[#0052cc]", text: "text-white" }].
            map((step, i, arr) =>
            <div key={step.label} className="flex flex-col sm:flex-row items-center">
                <motion.div
                {...fadeUp(i * 0.12)}
                className={`rounded-2xl border p-5 text-center w-36 ${step.color}`}>
                
                  <p className={`font-display font-bold text-base whitespace-pre-line ${step.text}`}>{step.label}</p>
                  <p className="text-white/60 text-xs mt-1">{step.sub}</p>
                </motion.div>
                {i < arr.length - 1 &&
              <ChevronRight className="w-6 h-6 text-white/30 mx-1 sm:mx-2 rotate-90 sm:rotate-0 my-1 sm:my-0 shrink-0" />
              }
              </div>
            )}
          </div>

          <motion.div {...fadeUp(0.4)} className="mt-14 grid md:grid-cols-3 gap-6">
            {[
            { label: "Per-Patient Revenue", value: "$300–$500", sub: "Across all three programs in a single episode" },
            { label: "Readmission Reduction", value: "8–15%", sub: "Average with structured TCM implementation" },
            { label: "CMS Alignment", value: "100%", sub: "Compliant with Medicare Fee-for-Service guidelines" }].
            map((m) =>
            <div key={m.label} className="bg-white/5 rounded-2xl p-6 border border-white/10 text-center">
                <p className="text-3xl font-display font-bold text-[#10B981]">{m.value}</p>
                <p className="text-sm font-semibold text-white mt-1">{m.label}</p>
                <p className="text-xs text-white/50 mt-1">{m.sub}</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── Why Health Mount ── */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center max-w-2xl mx-auto mb-14">
            <SectionLabel>Why Partner With Us</SectionLabel>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2B46]">
              Why Partner with Health Mount?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
            {
              icon: Users,
              title: "Clinical Expertise",
              points: [
              "Board-certified physicians and APPs",
              "Specialty-matched to your patient population",
              "48-hour average deployment",
              "Seamless EMR integration",
              "Ongoing quality metrics tracking"]

            },
            {
              icon: TrendingUp,
              title: "Revenue Optimization",
              points: [
              "Full CPT/HCPCS coding support",
              "Real-time billing capture dashboards",
              "Monthly ROI reports per program",
              "Payer-specific reimbursement guidance",
              "Zero missed billable encounters"]

            },
            {
              icon: Shield,
              title: "Compliance & Scale",
              points: [
              "100% CMS-aligned workflows",
              "HIPAA-compliant data infrastructure",
              "Documentation audit support",
              "Nationwide coverage in all 50 states",
              "Scalable from 50 to 500+ beds"]

            }].
            map((col, i) =>
            <motion.div
              key={col.title}
              {...fadeUp(i * 0.12)}
              className="bg-[#F9FAFB] rounded-2xl p-8 border border-[#E5E7EB]">
              
                <div className="w-12 h-12 rounded-2xl bg-[#EBF2FF] flex items-center justify-center mb-5">
                  <col.icon className="w-6 h-6 text-[#0052cc]" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0F2B46] mb-5">{col.title}</h3>
                <ul className="space-y-3">
                  {col.points.map((p) =>
                <li key={p} className="flex items-start gap-2.5 text-sm text-[#374151]">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      {p}
                    </li>
                )}
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section id="contact" className="py-20 lg:py-28 bg-[#0052cc]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp()}>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Optimize Your Transition Care Revenue?
            </h2>
            <p className="text-white/70 text-lg mb-10">
              Our team will build a custom projection showing exactly what TCM, RPM, and HSAT are worth to your facility — at no cost and with no obligation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0052cc] text-base font-bold px-8 py-4 rounded-xl transition-colors hover:bg-[#F0F7FF]">
                
                Get Your Customized ROI Projection
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:8009281087"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white text-base font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors">
                
                <Phone className="w-5 h-5" />
                800-928-1087
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#0F2B46] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#10B981] flex items-center justify-center">
                <Activity className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-white">Health Mount</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-xs text-white/40">
              <span>HIPAA Compliant</span>
              <span>CMS Aligned</span>
              <span>© 2026 Health Mount. All rights reserved.</span>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-xs text-white/30 leading-relaxed">
              <strong className="text-white/40">Reimbursement Disclaimer:</strong> All CPT code reimbursement rates shown are approximate national averages based on the 2026 CMS Medicare Physician Fee Schedule. Actual reimbursement varies by payer, geographic region, facility type, documentation quality, and individual plan contract terms. Health Mount does not guarantee specific reimbursement amounts. Consult your revenue cycle team and billing compliance officer for facility-specific projections. Information provided is for educational purposes only and does not constitute legal, financial, or medical advice.
            </p>
          </div>
        </div>
      </footer>
    </div>);

}
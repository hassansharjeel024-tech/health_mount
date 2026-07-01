import { useState, useEffect, useMemo } from "react";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import JobCard from "../components/jobs/JobCard";
import JobFilters from "../components/jobs/JobFilters";
import JobDetailModal from "../components/jobs/JobDetailModal";
import Navbar from "../components/landing/Navbar";
import Footer from "../components/landing/Footer";
import LeadCaptureModal from "../components/landing/LeadCaptureModal";

export default function JobBoard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [leadSource, setLeadSource] = useState("strategy_call");
  const [filters, setFilters] = useState({
    specialty: "All",
    assignmentType: "All",
    location: "",
    sort: "Newest",
  });

  useEffect(() => {
    base44.entities.JobPosting.filter({ isActive: true }).then((data) => {
      setJobs(data);
      setLoading(false);
    });
  }, []);

  const filteredJobs = useMemo(() => {
    let result = jobs.filter((j) => {
      const specMatch = filters.specialty === "All" || j.specialty === filters.specialty;
      const typeMatch = filters.assignmentType === "All" || j.assignmentType === filters.assignmentType;
      const locMatch = !filters.location || j.location?.toLowerCase().includes(filters.location.toLowerCase());
      return specMatch && typeMatch && locMatch;
    });

    if (filters.sort === "Newest") {
      result = [...result].sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    } else if (filters.sort === "Start Date") {
      result = [...result].sort((a, b) => new Date(a.startDate || "9999") - new Date(b.startDate || "9999"));
    }
    // Compensation sort is left as-is (string comparison is unreliable for mixed formats)

    return result;
  }, [jobs, filters]);

  const openLeadModal = (source) => {
    setLeadSource(source);
    setLeadModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8]">
      <Navbar onOpenModal={openLeadModal} />

      {/* Hero */}
      <section className="bg-[#0F2B46] pt-28 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.12),_transparent_60%)]" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto relative text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#10B981]/20 border border-[#10B981]/30 text-[#10B981] text-xs font-bold uppercase tracking-wider mb-5">
            <Briefcase className="w-3.5 h-3.5" />
            Locum & Permanent Positions
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">
            Health Mount Locum &amp; Permanent Opportunities
          </h1>
          <p className="text-lg text-white/60 max-w-xl mx-auto">
            Find your next assignment in Hospitalist, Emergency Medicine, or Outpatient Medicine
          </p>
        </motion.div>
      </section>

      {/* Filters */}
      <JobFilters filters={filters} onChange={setFilters} />

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="flex justify-center py-24">
            <div className="w-8 h-8 border-4 border-[#10B981]/30 border-t-[#10B981] rounded-full animate-spin" />
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="text-center py-24">
            <Briefcase className="w-12 h-12 text-[#D1D5DB] mx-auto mb-4" />
            <h3 className="font-display text-xl font-semibold text-[#0F2B46] mb-2">No opportunities found</h3>
            <p className="text-[#6B7280]">Check back soon or contact us directly — we post new roles regularly.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <JobCard job={job} onViewDetails={(j) => { setSelectedJob(j); setModalOpen(true); }} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Footer />

      <JobDetailModal job={selectedJob} open={modalOpen} onClose={() => setModalOpen(false)} />
      <LeadCaptureModal open={leadModalOpen} onClose={() => setLeadModalOpen(false)} source={leadSource} />
    </div>
  );
}
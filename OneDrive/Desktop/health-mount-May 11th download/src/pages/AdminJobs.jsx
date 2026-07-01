import { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Eye, EyeOff, Briefcase, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const specialties = ["Hospitalist", "Emergency Medicine", "Outpatient Medicine"];
const assignmentTypes = ["Locum Tenens", "Permanent", "Part-Time", "PRN"];

const EMPTY = {
  title: "", specialty: "Hospitalist", location: "", facilityName: "",
  assignmentType: "Locum Tenens", startDate: "", duration: "", schedule: "",
  compensation: "", description: "", requirements: "", contactEmail: "", isActive: true,
  postedDate: new Date().toISOString().split("T")[0],
};

function JobForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || EMPTY);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  const field = (label, key, type = "text", placeholder = "") => (
    <div className="space-y-1.5">
      <Label className="text-xs font-semibold text-[#374151]">{label}</Label>
      <Input
        type={type}
        placeholder={placeholder}
        value={form[key] || ""}
        onChange={(e) => set(key, e.target.value)}
        className="rounded-xl text-sm h-9"
      />
    </div>
  );

  const selectField = (label, key, options) => (
    <div className="space-y-1.5">
      <Label className="text-xs font-semibold text-[#374151]">{label}</Label>
      <select
        value={form[key]}
        onChange={(e) => set(key, e.target.value)}
        className="w-full rounded-xl border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring h-9"
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );

  const textareaField = (label, key, placeholder = "") => (
    <div className="space-y-1.5">
      <Label className="text-xs font-semibold text-[#374151]">{label}</Label>
      <textarea
        rows={4}
        placeholder={placeholder}
        value={form[key] || ""}
        onChange={(e) => set(key, e.target.value)}
        className="w-full rounded-xl border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none"
      />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        {field("Job Title *", "title", "text", "e.g., Hospitalist - Night Shift")}
        {field("Facility Name *", "facilityName", "text", "e.g., Metro General Hospital")}
        {field("Location *", "location", "text", "City, State")}
        {field("Contact Email", "contactEmail", "email", "jobs@healthmount.com")}
        {selectField("Specialty *", "specialty", specialties)}
        {selectField("Assignment Type *", "assignmentType", assignmentTypes)}
        {field("Start Date", "startDate", "date")}
        {field("Duration", "duration", "text", "e.g., 13 weeks, Ongoing")}
        {field("Schedule", "schedule", "text", "e.g., 7 on / 7 off")}
        {field("Compensation", "compensation", "text", "e.g., $220/hr")}
      </div>
      {textareaField("Description", "description", "Full job description...")}
      {textareaField("Requirements", "requirements", "Board certification, licensure, EMR experience...")}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="isActive"
          checked={form.isActive}
          onChange={(e) => set("isActive", e.target.checked)}
          className="w-4 h-4 rounded"
        />
        <Label htmlFor="isActive" className="text-sm cursor-pointer">Active (visible on job board)</Label>
      </div>
      <div className="flex gap-3 pt-2">
        <Button type="submit" className="bg-[#10B981] hover:bg-[#0ea472] text-white rounded-xl">Save Posting</Button>
        <Button type="button" variant="outline" onClick={onCancel} className="rounded-xl">Cancel</Button>
      </div>
    </form>
  );
}

export default function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser);
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const data = await base44.entities.JobPosting.list("-created_date");
    setJobs(data);
    setLoading(false);
  };

  const handleSave = async (form) => {
    if (editingJob) {
      await base44.entities.JobPosting.update(editingJob.id, form);
    } else {
      await base44.entities.JobPosting.create(form);
    }
    setDialogOpen(false);
    setEditingJob(null);
    fetchJobs();
  };

  const handleToggle = async (job) => {
    await base44.entities.JobPosting.update(job.id, { isActive: !job.isActive });
    fetchJobs();
  };

  const handleDelete = async (job) => {
    if (!confirm(`Delete "${job.title}"?`)) return;
    await base44.entities.JobPosting.delete(job.id);
    fetchJobs();
  };

  if (user && user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F6F8]">
        <div className="text-center">
          <h2 className="font-display text-xl font-bold text-[#0F2B46]">Access Denied</h2>
          <p className="text-[#6B7280] mt-2">Admin access required.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F6F8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link to="/job-board" className="inline-flex items-center gap-1.5 text-sm text-[#6B7280] hover:text-[#0F2B46] mb-3 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Job Board
            </Link>
            <h1 className="font-display text-2xl font-bold text-[#0F2B46] flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-[#10B981]" />
              Manage Job Postings
            </h1>
            <p className="text-sm text-[#6B7280] mt-1">{jobs.length} total posting{jobs.length !== 1 ? "s" : ""}</p>
          </div>
          <Button
            className="bg-[#10B981] hover:bg-[#0ea472] text-white rounded-xl gap-2"
            onClick={() => { setEditingJob(null); setDialogOpen(true); }}
          >
            <Plus className="w-4 h-4" /> New Posting
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-24">
            <div className="w-8 h-8 border-4 border-[#10B981]/30 border-t-[#10B981] rounded-full animate-spin" />
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-24 text-[#9CA3AF]">No job postings yet. Create your first one!</div>
        ) : (
          <div className="space-y-3">
            {jobs.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className={`bg-white rounded-2xl border ${job.isActive ? "border-[#E5E7EB]" : "border-dashed border-[#D1D5DB] opacity-60"} p-5 flex flex-col sm:flex-row sm:items-center gap-4`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`w-2 h-2 rounded-full ${job.isActive ? "bg-[#10B981]" : "bg-[#D1D5DB]"}`} />
                    <h3 className="font-display font-semibold text-[#0F2B46]">{job.title}</h3>
                  </div>
                  <p className="text-sm text-[#6B7280]">{job.facilityName} · {job.location} · {job.specialty} · {job.assignmentType}</p>
                  {job.compensation && <p className="text-sm font-medium text-[#10B981] mt-0.5">{job.compensation}</p>}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-lg gap-1.5 text-xs"
                    onClick={() => handleToggle(job)}
                  >
                    {job.isActive ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {job.isActive ? "Hide" : "Show"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-lg gap-1.5 text-xs"
                    onClick={() => { setEditingJob(job); setDialogOpen(true); }}
                  >
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-lg gap-1.5 text-xs text-red-500 border-red-200 hover:bg-red-50"
                    onClick={() => handleDelete(job)}
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-2xl rounded-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              {editingJob ? "Edit Job Posting" : "New Job Posting"}
            </DialogTitle>
          </DialogHeader>
          <JobForm
            initial={editingJob}
            onSave={handleSave}
            onCancel={() => { setDialogOpen(false); setEditingJob(null); }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
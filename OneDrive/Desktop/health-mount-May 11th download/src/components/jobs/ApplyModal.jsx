import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { base44 } from "@/api/base44Client";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";

export default function ApplyModal({ open, onClose, job }) {
  const [form, setForm] = useState({ name: "", email: "", specialtyInterest: "", linkedinUrl: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await base44.entities.JobApplication.create({
        ...form,
        jobPostingId: job.id,
        jobTitle: job.title,
      });
      await base44.functions.invoke("sendLeadEmail", {
        name: form.name,
        email: form.email,
        hospital_name: `Application for: ${job.title}`,
        source: "job_application",
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setSubmitted(true);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", specialtyInterest: "", linkedinUrl: "", message: "" });
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md rounded-2xl">
        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#ECFDF5] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 text-[#10B981]" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#0F2B46]">Application Submitted!</h3>
            <p className="text-sm text-[#6B7280]">Our team will be in touch with you shortly.</p>
            <Button className="bg-[#10B981] hover:bg-[#0ea472] text-white font-semibold px-6 rounded-xl" onClick={handleClose}>
              Done
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-display text-xl">Apply for Position</DialogTitle>
              <DialogDescription>{job?.title} — {job?.facilityName}</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-2">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input required placeholder="Dr. Jane Smith" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input required type="email" placeholder="jane@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label>Specialty Interest</Label>
                <Input placeholder="e.g., Hospitalist, Emergency Medicine" value={form.specialtyInterest} onChange={(e) => setForm({ ...form, specialtyInterest: e.target.value })} className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label>LinkedIn URL</Label>
                <Input placeholder="https://linkedin.com/in/..." value={form.linkedinUrl} onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })} className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label>Message (optional)</Label>
                <textarea
                  rows={3}
                  placeholder="Tell us about yourself..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring resize-none"
                />
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-[#10B981] hover:bg-[#0ea472] text-white font-semibold h-11 rounded-xl">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><span>Submit Application</span><ArrowRight className="w-4 h-4 ml-2" /></>}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
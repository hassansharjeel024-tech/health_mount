import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Clock, DollarSign, Building2, Mail, ArrowLeft } from "lucide-react";
import { useState } from "react";
import ApplyModal from "./ApplyModal";

const specialtyColors = {
  "Hospitalist": "bg-blue-100 text-blue-700",
  "Emergency Medicine": "bg-red-100 text-red-700",
  "Outpatient Medicine": "bg-green-100 text-green-700",
};

export default function JobDetailModal({ job, open, onClose }) {
  const [applyOpen, setApplyOpen] = useState(false);

  if (!job) return null;

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-2xl rounded-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 text-sm text-[#6B7280] hover:text-[#0F2B46] transition-colors mb-2 w-fit"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Opportunities
            </button>
            <div className="flex flex-wrap gap-2 mb-2">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${specialtyColors[job.specialty] || "bg-gray-100 text-gray-700"}`}>
                {job.specialty}
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-100 text-purple-700">
                {job.assignmentType}
              </span>
            </div>
            <DialogTitle className="font-display text-2xl font-bold text-[#0F2B46] leading-tight">
              {job.title}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-2">
            <div className="grid sm:grid-cols-2 gap-3 p-4 bg-[#F5F6F8] rounded-xl">
              <div className="flex items-center gap-2 text-sm text-[#374151]">
                <Building2 className="w-4 h-4 text-[#10B981]" />
                <span className="font-medium">{job.facilityName}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#374151]">
                <MapPin className="w-4 h-4 text-[#10B981]" />
                <span>{job.location}</span>
              </div>
              {job.startDate && (
                <div className="flex items-center gap-2 text-sm text-[#374151]">
                  <Calendar className="w-4 h-4 text-[#10B981]" />
                  <span>Start: {job.startDate}</span>
                </div>
              )}
              {job.duration && (
                <div className="flex items-center gap-2 text-sm text-[#374151]">
                  <Clock className="w-4 h-4 text-[#10B981]" />
                  <span>{job.duration}</span>
                </div>
              )}
              {job.schedule && (
                <div className="flex items-center gap-2 text-sm text-[#374151]">
                  <Clock className="w-4 h-4 text-[#9CA3AF]" />
                  <span>{job.schedule}</span>
                </div>
              )}
              {job.compensation && (
                <div className="flex items-center gap-2 text-sm font-bold text-[#0F2B46]">
                  <DollarSign className="w-4 h-4 text-[#10B981]" />
                  <span>{job.compensation}</span>
                </div>
              )}
            </div>

            {job.description && (
              <div>
                <h4 className="font-display font-semibold text-[#0F2B46] mb-2">About This Role</h4>
                <p className="text-sm text-[#6B7280] leading-relaxed whitespace-pre-line">{job.description}</p>
              </div>
            )}

            {job.requirements && (
              <div>
                <h4 className="font-display font-semibold text-[#0F2B46] mb-2">Requirements</h4>
                <p className="text-sm text-[#6B7280] leading-relaxed whitespace-pre-line">{job.requirements}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-[#E5E7EB]">
              <Button
                className="flex-1 bg-[#10B981] hover:bg-[#0ea472] text-white font-semibold h-11 rounded-xl"
                onClick={() => setApplyOpen(true)}
              >
                Apply Now
              </Button>
              {job.contactEmail && (
                <Button
                  variant="outline"
                  className="flex-1 border-[#E5E7EB] text-[#374151] h-11 rounded-xl"
                  asChild
                >
                  <a href={`mailto:${job.contactEmail}`}>
                    <Mail className="w-4 h-4 mr-2" />
                    Email Us
                  </a>
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ApplyModal
        open={applyOpen}
        onClose={() => setApplyOpen(false)}
        job={job}
      />
    </>
  );
}
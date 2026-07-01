import { MapPin, Calendar, Clock, DollarSign, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const specialtyColors = {
  "Hospitalist": "bg-blue-100 text-blue-700",
  "Emergency Medicine": "bg-red-100 text-red-700",
  "Outpatient Medicine": "bg-green-100 text-green-700",
};

const assignmentColors = {
  "Locum Tenens": "bg-purple-100 text-purple-700",
  "Permanent": "bg-amber-100 text-amber-700",
  "Part-Time": "bg-sky-100 text-sky-700",
  "PRN": "bg-orange-100 text-orange-700",
};

export default function JobCard({ job, onViewDetails }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${specialtyColors[job.specialty] || "bg-gray-100 text-gray-700"}`}>
          {job.specialty}
        </span>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${assignmentColors[job.assignmentType] || "bg-gray-100 text-gray-700"}`}>
          {job.assignmentType}
        </span>
      </div>

      <div>
        <h3 className="font-display text-lg font-bold text-[#0F2B46] leading-tight">{job.title}</h3>
        <div className="flex items-center gap-1.5 mt-1 text-sm text-[#6B7280]">
          <Building2 className="w-3.5 h-3.5 shrink-0" />
          <span>{job.facilityName}</span>
        </div>
        <div className="flex items-center gap-1.5 mt-0.5 text-sm text-[#6B7280]">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span>{job.location}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm">
        {job.startDate && (
          <div className="flex items-center gap-1.5 text-[#374151]">
            <Calendar className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
            <span>{job.startDate}</span>
          </div>
        )}
        {job.duration && (
          <div className="flex items-center gap-1.5 text-[#374151]">
            <Clock className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
            <span>{job.duration}</span>
          </div>
        )}
        {job.schedule && (
          <div className="flex items-center gap-1.5 text-[#374151] col-span-2">
            <Clock className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
            <span className="text-[#6B7280]">{job.schedule}</span>
          </div>
        )}
        {job.compensation && (
          <div className="flex items-center gap-1.5 text-[#374151] col-span-2">
            <DollarSign className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
            <span className="font-semibold text-[#0F2B46]">{job.compensation}</span>
          </div>
        )}
      </div>

      <Button
        className="mt-auto bg-[#0F2B46] hover:bg-[#0F2B46]/90 text-white rounded-xl w-full"
        onClick={() => onViewDetails(job)}
      >
        View Details
      </Button>
    </div>
  );
}
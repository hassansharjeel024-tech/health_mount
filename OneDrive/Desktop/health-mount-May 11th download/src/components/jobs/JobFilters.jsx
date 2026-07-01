import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const specialties = ["All", "Hospitalist", "Emergency Medicine", "Outpatient Medicine"];
const assignmentTypes = ["All", "Locum Tenens", "Permanent", "Part-Time", "PRN"];
const sortOptions = ["Newest", "Compensation", "Start Date"];

export default function JobFilters({ filters, onChange }) {
  const set = (key, val) => onChange({ ...filters, [key]: val });
  const hasFilters = filters.specialty !== "All" || filters.assignmentType !== "All" || filters.location || filters.sort !== "Newest";

  return (
    <div className="bg-white border-b border-[#E5E7EB] sticky top-0 z-10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap gap-3 items-center">
          {/* Location search */}
          <div className="relative flex-1 min-w-[180px] max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
            <Input
              placeholder="Search location..."
              value={filters.location}
              onChange={(e) => set("location", e.target.value)}
              className="pl-9 rounded-xl h-9"
            />
          </div>

          {/* Specialty filter */}
          <div className="flex gap-1.5 flex-wrap">
            {specialties.map((s) => (
              <button
                key={s}
                onClick={() => set("specialty", s)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                  filters.specialty === s
                    ? "bg-[#0F2B46] text-white border-[#0F2B46]"
                    : "bg-white text-[#374151] border-[#E5E7EB] hover:border-[#0F2B46]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Assignment type filter */}
          <div className="flex gap-1.5 flex-wrap">
            {assignmentTypes.map((t) => (
              <button
                key={t}
                onClick={() => set("assignmentType", t)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                  filters.assignmentType === t
                    ? "bg-[#10B981] text-white border-[#10B981]"
                    : "bg-white text-[#374151] border-[#E5E7EB] hover:border-[#10B981]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex gap-1.5 flex-wrap ml-auto">
            <span className="text-xs text-[#9CA3AF] self-center">Sort:</span>
            {sortOptions.map((s) => (
              <button
                key={s}
                onClick={() => set("sort", s)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                  filters.sort === s
                    ? "bg-[#F5F6F8] text-[#0F2B46] border-[#0F2B46]"
                    : "bg-white text-[#9CA3AF] border-[#E5E7EB] hover:border-[#9CA3AF]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Clear */}
          {hasFilters && (
            <button
              onClick={() => onChange({ specialty: "All", assignmentType: "All", location: "", sort: "Newest" })}
              className="flex items-center gap-1 text-xs text-[#6B7280] hover:text-[#0F2B46] transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
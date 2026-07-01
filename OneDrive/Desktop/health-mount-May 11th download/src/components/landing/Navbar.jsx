import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Activity, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar({ onOpenModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "How It Works", href: "#how-it-works" },
    { label: "Services", href: "#services" },
    { label: "ROI Calculator", href: "#calculator" },
    { label: "Team", href: "#team" },
    { label: "About", href: "#trust" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#0F2B46] flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-[#0F2B46]">Health Mount</span>
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#6B7280] hover:text-[#0F2B46] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/job-board"
              className="flex items-center gap-1.5 text-sm font-medium text-[#10B981] hover:text-[#0ea472] transition-colors"
            >
              <Briefcase className="w-4 h-4" />
              Locum Assignments
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="ghost"
              className="text-sm font-medium text-[#374151]"
              onClick={() => onOpenModal("strategy_call")}
            >
              Book a Call
            </Button>
            <Button
              className="bg-[#10B981] hover:bg-[#0ea472] text-white text-sm font-semibold px-5 rounded-lg"
              onClick={() => onOpenModal("roi_model")}
            >
              Get Your ROI Model
            </Button>
          </div>

          <button className="lg:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E5E7EB]">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-sm font-medium text-[#6B7280] hover:text-[#0F2B46] py-2"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/job-board"
              className="flex items-center gap-1.5 text-sm font-medium text-[#10B981] py-2"
              onClick={() => setMobileOpen(false)}
            >
              <Briefcase className="w-4 h-4" />
              Locum Assignments
            </Link>
            <div className="pt-3 space-y-2 border-t border-[#E5E7EB]">
              <Button variant="outline" className="w-full" onClick={() => { onOpenModal("strategy_call"); setMobileOpen(false); }}>
                Book a Call
              </Button>
              <Button
                className="w-full bg-[#10B981] hover:bg-[#0ea472] text-white"
                onClick={() => { onOpenModal("roi_model"); setMobileOpen(false); }}
              >
                Get Your ROI Model
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
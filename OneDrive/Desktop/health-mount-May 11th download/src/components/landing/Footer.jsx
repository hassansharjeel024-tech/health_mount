import { Activity, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0F2B46] text-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-lg bg-[#10B981] flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white">Health Mount</span>
            </div>
            <p className="text-sm text-white/40 max-w-sm">
              Boutique locum staffing, built for financial performance. We help hospitals nationwide reduce costs, close gaps, and drive bottom-line results through smarter workforce strategy.
            </p>
            <a href="tel:8009281087" className="inline-flex items-center gap-2 mt-4 text-sm text-white/60 hover:text-white transition-colors">
              <Phone className="w-4 h-4 text-[#10B981]" />
              800-928-1087
            </a>
          </div>

          <div className="flex gap-12">
            <div>
              <h4 className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-3">Services</h4>
              <ul className="space-y-2 text-sm text-white/50">
                <li>Hospital Medicine</li>
                <li>Emergency Medicine</li>
                <li>Transition Care</li>
                <li>Remote Patient Monitoring</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-white/50">
                <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#calculator" className="hover:text-white transition-colors">ROI Calculator</a></li>
                <li><a href="#team" className="hover:text-white transition-colors">Team</a></li>
                <li><a href="#trust" className="hover:text-white transition-colors">Trust & Compliance</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Member Association Badges */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-8 mb-6">
          <p className="w-full text-center text-xs text-white/30 uppercase tracking-widest mb-1">Proud Member Of</p>
          <a href="https://www.nalto.org" target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-90 transition-opacity">
            <img
              src="https://nalto.memberclicks.net/assets/LOGOSUITE/NALTO%20Member%20Logo%20-%20Active.png"
              alt="NALTO Member"
              className="h-12 w-auto object-contain brightness-0 invert"
            />
          </a>
          <a href="https://www.napr.org" target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-90 transition-opacity flex flex-col items-center">
            <span className="text-xl font-display font-black text-[#c8873a] tracking-tight leading-none">NAPR</span>
            <span className="text-[8px] text-white/50 uppercase tracking-widest leading-tight text-center mt-0.5">
              National Association of<br />Physician Recruiters
            </span>
          </a>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">© {new Date().getFullYear()} Health Mount. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-white/30">
            <span>HIPAA Compliant</span>
            <span>CMS Aligned</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
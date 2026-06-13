import { Truck, Phone, Mail, MapPin, ShieldCheck, Download } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F172A] text-slate-350 font-sans mt-auto" id="site-footer">
      {/* Upper Footer: Quick stats & credentials banner */}
      <div className="border-b border-white/5 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#2563EB]/10 text-[#2563EB] rounded-sm border border-[#2563EB]/25">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-white text-sm font-bold tracking-tight">MSME Registration Compliant</p>
              <p className="text-xs text-slate-400 mt-0.5">Government of India Registered Logistics Service Enterprise</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button
              onClick={() => handleNavClick("profile")}
              className="flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white px-4 py-2.5 rounded-sm border border-slate-800 hover:border-slate-700 hover:bg-slate-900 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Download Corporate Presentation
            </button>
            <button
              onClick={() => handleNavClick("contact")}
              className="bg-[#2563EB] hover:bg-[#2563EB]/90 text-white font-bold text-xs px-5 py-2.5 rounded-sm transition-transform hover:-translate-y-0.5"
            >
              Request Call-back
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#2563EB] text-white flex items-center justify-center rounded-sm">
                <Truck className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-white tracking-widest text-sm font-mono">
                ANGALAESWARI TRANSPORT
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Serving the nation with dedication for over 17 years. Specialized in high-duty commercial chassis movement and SLA-driven logistics support.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Registered MSME Transport Partner
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-6 pb-2 border-b border-slate-800">
              Corporate Links
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <button 
                  onClick={() => handleNavClick("home")}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-left focus:outline-none"
                >
                  Home Dashboard
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick("about")}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-left focus:outline-none"
                >
                  About the Enterprise
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick("services")}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-left focus:outline-none"
                >
                  Commercial Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick("operations")}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-left focus:outline-none"
                >
                  National Operations Coverage
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick("profile")}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-left focus:outline-none"
                >
                  Company Registration Profile
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Logistics Capabilities */}
          <div>
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-6 pb-2 border-b border-slate-800">
              Our Capabilities
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Heavy Vehicle Chassis Driveway
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Proof Of Delivery Compliance
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Bulk Fleet Coordination
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Nationwide Experienced Driver Allocation
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Strategic National Route Diagnosis
              </li>
            </ul>
          </div>

          {/* Column 4: Reach Info */}
          <div>
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-6 pb-2 border-b border-slate-800">
              Headquarters Info
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">
                  Chennai, Tamil Nadu, India
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-slate-500 text-xs">Proprietor Contact</span>
                  <a href="tel:+919176372334" className="text-white hover:text-[#2563EB] font-bold transition-colors">
                    +91 9176372334
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-slate-500 text-xs">Enterprise Mail</span>
                  <a href="mailto:marimuthu59706@gmail.com" className="text-white hover:text-[#2563EB] transition-colors break-all">
                    marimuthu59706@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Extreme Bottom Bar */}
      <div className="border-t border-slate-800/80 bg-slate-950 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>
            &copy; {currentYear} Angalaeswari Transport. All Rights Reserved. Govt of India MSME Registered.
          </p>
          <div className="flex gap-6">
            <a href="#site-header" className="hover:text-slate-300">Terms of Transport</a>
            <span>•</span>
            <a href="#site-header" className="hover:text-slate-300">SLA Guidelines</a>
            <span>•</span>
            <span className="text-slate-600">Site is fully responsive</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

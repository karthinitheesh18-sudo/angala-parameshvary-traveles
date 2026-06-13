import { useState } from "react";
import { Truck, Phone, Menu, X, Shield, FileText } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    { title: "Home", tab: "home" },
    { title: "About Us", tab: "about" },
    { title: "Services", tab: "services" },
    { title: "Operations", tab: "operations" },
    { title: "Company Profile", tab: "profile" },
    { title: "Contact", tab: "contact" }
  ];

  const handleNavClick = (tab: string) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    // Scroll smoothly to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full" id="site-header">
      {/* Top Bar for Urgent/Official Updates (similar to enterprise logistics sites) */}
      <div className="bg-slate-900 text-white text-xs py-2 px-4 shadow-sm border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-slate-300 font-medium">Pan-India Operations Live: Deployed over National Highway Networks</span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-blue-400" /> Government MSME Registered
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-blue-400" /> Professional SLA-Backed POD
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white border-b border-slate-100 backdrop-blur-md bg-opacity-95 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo Part */}
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => handleNavClick("home")}
            >
              <div className="w-10 h-10 bg-[#0F172A] flex items-center justify-center rounded-sm transition-colors duration-300 group-hover:bg-[#2563EB] shadow-sm">
                <span className="text-white font-extrabold text-xl">A</span>
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-extrabold text-lg tracking-tight text-[#0F172A] leading-none uppercase">
                  ANGALAESWARI
                </span>
                <span className="font-sans font-semibold text-xs tracking-widest text-[#2563EB] uppercase mt-1">
                  TRANSPORT
                </span>
              </div>
            </div>

            {/* Desktop Navigation Linkages */}
            <div className="hidden lg:flex items-center h-full gap-4">
              {navigationItems.map((item) => {
                const isActive = activeTab === item.tab;
                return (
                  <button
                    key={item.tab}
                    onClick={() => handleNavClick(item.tab)}
                    className={`h-full px-2 font-sans font-bold text-sm transition-all duration-200 outline-none border-b-2 flex items-center ${
                      isActive
                        ? "text-[#2563EB] border-[#2563EB]"
                        : "text-slate-600 hover:text-[#2563EB] border-transparent"
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>

            {/* Quick Contact & Action Buttons */}
            <div className="hidden sm:flex items-center gap-4">
              <a 
                href="tel:+919176372334" 
                className="flex items-center gap-2 px-3.5 py-1.5 border border-slate-200 rounded-sm hover:border-slate-350 transition-colors"
              >
                <div className="p-1 rounded-sm bg-slate-100 text-slate-700">
                  <Phone className="w-4 h-4 text-[#2563EB]" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-sans font-medium text-slate-400 leading-none">Call Operator</span>
                  <span className="text-sm font-sans font-bold text-slate-800 leading-normal mt-0.5">+91 9176372334</span>
                </div>
              </a>

              <button
                onClick={() => handleNavClick("contact")}
                className="bg-[#0F172A] hover:bg-[#2563EB] text-white font-sans font-bold text-sm px-6 py-2.5 rounded-sm shadow-sm transition-all duration-200"
              >
                Get Quote
              </button>
            </div>

            {/* Mobile menu trigger */}
            <div className="flex items-center lg:hidden gap-2">
              <a 
                href="tel:+919176372334" 
                className="p-2 border border-slate-200 rounded-sm text-slate-705 hover:bg-slate-50 sm:hidden"
                aria-label="Call Operator"
              >
                <Phone className="w-5 h-5 text-[#2563EB]" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 border border-slate-200 rounded-sm text-slate-705 hover:bg-slate-50 outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu items with smooth expansion */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white shadow-md">
            <div className="pt-2 pb-4 space-y-1 shadow-inner">
              {navigationItems.map((item) => {
                const isActive = activeTab === item.tab;
                return (
                  <button
                    key={item.tab}
                    onClick={() => handleNavClick(item.tab)}
                    className={`block w-full text-left px-6 py-3 font-sans font-bold text-base transition-colors border-l-4 ${
                      isActive
                        ? "text-[#2563EB] bg-slate-50 border-[#2563EB]"
                        : "text-slate-600 hover:bg-slate-50 border-transparent"
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}

              <div className="pt-4 border-t border-slate-100 flex flex-col gap-2 px-6">
                <div className="flex items-center gap-3 text-slate-600 text-sm">
                  <Phone className="w-4 h-4 text-[#2563EB]" />
                  <div>
                    <p className="text-xs text-slate-400">Direct Contact Operator</p>
                    <a href="tel:+919176372334" className="font-bold text-slate-800 text-base leading-normal hover:underline">
                      +91 9176372334
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleNavClick("contact")}
                  className="w-full mt-2 bg-[#0F172A] hover:bg-[#2563EB] text-white text-center font-sans font-bold py-3 px-4 rounded-sm shadow transition-colors"
                >
                  Request Transit Inquiry
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

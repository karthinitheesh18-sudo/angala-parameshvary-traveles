import { Users, Shield, Target, Eye, ShieldAlert, Award, FileCheck, Globe } from "lucide-react";
import { CORE_VALUES } from "../data";
import { motion } from "motion/react";

export default function AboutView() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-16 pb-16 font-sans"
      id="about-view-wrapper"
    >
      {/* Intro Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4" id="about-intro-block">
        <span className="text-[#2563EB] font-extrabold text-xs uppercase tracking-widest font-mono">The Angalaeswari Narrative</span>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-tight font-display">
          Over 17 Years of Uncompromising Transportation Integrity
        </h2>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
          Angalaeswari Transport is a Government of India MSME-registered enterprise built on steady highway performance, strict legal compliances, and immediate SLA execution.
        </p>
      </section>

      {/* Main Core Overview / History */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="about-history">
        <div className="lg:col-span-12 xl:col-span-7 space-y-6">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight font-display">Our Established Corporate Base</h3>
          
          <div className="space-y-4 text-slate-655 text-sm sm:text-base leading-relaxed">
            <p>
              In the fast-moving logistics sphere, we recognized early on that transporting heavy, newly-manufactured commercial chassis requires a specialized and dedicated driver network. Since our inception in 2009, we have stayed committed to one mandate: providing manufacturers and dealership associations with verified operators who can safely transport high-duty vehicle chassis over long routes.
            </p>
            <p>
              We established our headquarters in Chennai, Tamil Nadu—one of India's prominent manufacturing and transport corridors. By combining extensive route planning with rigorous background testing, we have built a network of over 2,000 professional heavy-duty commercial drivers, allowing us to manage bulk manufacturer dispatches simultaneously while keeping delays to a absolute minimum.
            </p>
          </div>

          {/* Quick Highlight Grid */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="p-4 bg-slate-50 border border-slate-150 rounded-sm flex items-center gap-3">
              <Award className="w-5 h-5 text-[#2563EB] shrink-0" />
              <div>
                <p className="font-extrabold text-slate-900 text-sm leading-none">17+ Years</p>
                <p className="text-[10px] text-slate-400 uppercase mt-1">Enterprise History</p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-150 rounded-sm flex items-center gap-3">
              <Shield className="w-5 h-5 text-[#2563EB] shrink-0" />
              <div>
                <p className="font-extrabold text-slate-900 text-sm leading-none">MSME Regd</p>
                <p className="text-[10px] text-slate-400 uppercase mt-1">Udyam Certified</p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-150 rounded-sm flex items-center gap-3">
              <Globe className="w-5 h-5 text-[#2563EB] shrink-0" />
              <div>
                <p className="font-extrabold text-slate-900 text-sm leading-none">Pan-India</p>
                <p className="text-[10px] text-slate-400 uppercase mt-1">Route Operations</p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-150 rounded-sm flex items-center gap-3">
              <Users className="w-5 h-5 text-[#2563EB] shrink-0" />
              <div>
                <p className="font-extrabold text-slate-900 text-sm leading-none">2,000+ Pool</p>
                <p className="text-[10px] text-slate-400 uppercase mt-1">Verified Drivers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Founder Card - A. Marimuthu */}
        <div className="lg:col-span-12 xl:col-span-5 relative" id="about-proprietor-section">
          {/* Subtle frame card */}
          <div className="relative bg-white border border-slate-200 rounded-sm shadow-sm overflow-hidden p-6 sm:p-8 space-y-6">
            <div className="absolute right-0 top-0 w-24 h-24 bg-[#2563EB]/5 rounded-none pointer-events-none" />
            
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold text-[#2563EB] tracking-wider font-mono uppercase bg-blue-50/70 px-2.5 py-0.5 rounded-sm">
                Founder &amp; Proprietor
              </span>
              <h4 className="text-2xl font-black text-slate-900 tracking-tight font-display">Mr. A. Marimuthu</h4>
              <p className="text-xs text-slate-455">Proprietor, Angalaeswari Transport</p>
            </div>

            {/* Representative quote style block */}
            <div className="relative border-l-4 border-[#2563EB] bg-slate-50 p-4 rounded-r-sm">
              <p className="text-slate-700 text-xs sm:text-sm italic leading-relaxed">
                "Our relationship with our clients is built on performance, not promises. Every vehicle chessis we move represents the commitment of our entire driver network. Over 17 years, we have proven that consistent POD documentation, driver welfare, and transparent operations create true logistics credibility."
              </p>
            </div>

            {/* Management sign-off detail */}
            <div className="flex justify-between items-center pt-2 border-t border-slate-100">
              <div className="text-left">
                <span className="text-slate-450 text-[10px]">Head Office Log</span>
                <p className="font-bold text-slate-800 text-xs mt-0.5">Chennai Command Centre</p>
              </div>
              <div className="text-right">
                <span className="text-slate-450 text-[10px]">Direct Mobile</span>
                <p className="font-bold text-[#2563EB] text-xs mt-0.5">+91 9176372334</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Sections */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8" id="about-vision-mission">
        {/* Vision Card */}
        <div className="bg-[#0F172A] text-white rounded-sm p-8 relative overflow-hidden border border-slate-850">
          <div className="absolute right-6 top-6 text-slate-850 pointer-events-none">
            <Eye className="w-16 h-16 stroke-[1.5]" />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="w-10 h-10 bg-[#2563EB]/20 text-[#2563EB] rounded-sm flex items-center justify-center font-bold font-mono">
              V
            </div>
            <h4 className="text-xl font-bold text-white font-display">Our Enterprise Vision Statement</h4>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              To remain India's premier model driveway trans-partner for major commercial vehicle assemblers; setting undisputed parameters in highway route diagnostics, driver safety audits, and rapid POD digital returns.
            </p>
          </div>
        </div>

        {/* Mission Card */}
        <div className="bg-white border border-slate-200 rounded-sm p-8 relative overflow-hidden shadow-sm">
          <div className="absolute right-6 top-6 text-slate-100 pointer-events-none">
            <Target className="w-16 h-16 stroke-[1.5]" />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="w-10 h-10 bg-[#2563EB]/10 text-[#2563EB] rounded-sm flex items-center justify-center font-bold font-mono">
              M
            </div>
            <h4 className="text-xl font-bold text-slate-900 font-display">Our Operational Mission</h4>
            <p className="text-xs sm:text-sm text-slate-550 leading-relaxed">
              To supply persistent, highly disciplined vehicle movement relays while keeping driver welfare at the forefront of operations. We aim to secure client logistics budgets through optimal route discovery and full regulatory MSME compliances.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="space-y-10" id="about-core-values">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-[#2563EB] font-extrabold text-xs uppercase tracking-widest font-mono">Our Operational Pillars</span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-tight font-display">
            Valued Principles we Hold Deep
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            These corporate drivers ensure we maintain reliable transits year after year.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {CORE_VALUES.map((val, idx) => {
            const displayIcon = () => {
              switch (val.iconName) {
                case "ShieldCheck": return <Shield className="w-5 h-5 text-emerald-600" />;
                case "AlertTriangle": return <ShieldAlert className="w-5 h-5 text-amber-600" />;
                case "Activity": return <Award className="w-5 h-5 text-[#2563EB]" />;
                case "CalendarClock": return <FileCheck className="w-5 h-5 text-purple-650" />;
                default: return <Eye className="w-5 h-5 text-cyan-600" />;
              }
            };

            return (
              <div 
                key={idx}
                className="p-5 bg-white rounded-sm border border-slate-200/80 flex flex-col justify-between hover:border-[#2563EB]/35 transition-colors"
              >
                <div className="space-y-3">
                  <div className="p-2 bg-slate-50 border border-slate-150 rounded-sm w-fit shadow-xs">
                    {displayIcon()}
                  </div>
                  <h4 className="font-extrabold text-slate-900 text-sm font-sans">{val.title}</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{val.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}

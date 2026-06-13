import { Award, Users, Map, FileCheck, ArrowRight, Shield, Clock, Phone, CheckCircle, ChevronRight, Layers, Building, TrendingUp, Network } from "lucide-react";
import { COMPAN_STATS, SERVICES_DATA, INDUSTRIES_SERVED } from "../data";
import { motion } from "motion/react";
import { PremiumCardPlayground } from "./PremiumMotionCard";

interface HomeViewProps {
  setActiveTab: (tab: string) => void;
}

export default function HomeView({ setActiveTab }: HomeViewProps) {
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

  const getIndustryIcon = (className: string) => {
    switch (className) {
      case "Layers": return <Layers className="w-5 h-5 text-blue-600" />;
      case "Users": return <Users className="w-5 h-5 text-blue-600" />;
      case "Building": return <Building className="w-5 h-5 text-blue-600" />;
      case "TrendingUp": return <TrendingUp className="w-5 h-5 text-blue-600" />;
      default: return <Network className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-20 pb-16"
      id="home-view-wrapper"
    >
      {/* DHL Inspired Hero Section */}
      <section className="relative overflow-hidden bg-white text-slate-900 py-16 lg:py-24 font-sans border-b border-slate-100" id="home-hero">
        {/* Absolute Background Graphics representing Route Lines */}
        <div className="absolute inset-0 bg-cover bg-center opacity-5 pointer-events-none" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=1600')` }}></div>
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#2563EB 2px, transparent 2px)", backgroundSize: "28px 28px" }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none" />
        
        {/* Subtle India Route line overlay simulation */}
        <div className="absolute right-0 top-1/4 bottom-1/4 w-1/3 opacity-20 hidden lg:block border-l-2 border-dashed border-[#2563EB]/40 rounded-none pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content Column */}
            <motion.div variants={itemVariants} className="space-y-6">
              <span className="inline-flex items-center gap-2 bg-[#2563EB]/10 text-[#2563EB] font-extrabold text-xs px-3.5 py-1.5 rounded-sm border border-[#2563EB]/20 uppercase tracking-widest bg-blue-50/5">
                <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" /> 17+ Years of Nationwide Delivery
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-tight font-display">
                Reliable Heavy Vehicle <span className="text-[#2563EB]">Transportation</span> Across India
              </h1>

              <p className="text-slate-600 text-base sm:text-lg max-w-xl leading-relaxed">
                17+ Years of Experience in Commercial Vehicle Transportation, POD Document Management, and SLA-Backed Nationwide Logistics Operations.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={() => setActiveTab("contact")}
                  className="bg-[#2563EB] hover:bg-[#2563EB]/90 text-white font-bold px-8 py-4 rounded-sm shadow-md transition-all duration-200"
                >
                  Get a Transport Quote
                </button>
                <button
                  onClick={() => setActiveTab("profile")}
                  className="bg-transparent hover:bg-slate-50 text-slate-700 hover:text-slate-900 font-bold px-8 py-4 rounded-sm border-2 border-slate-200 transition-all duration-200"
                >
                  Download Company Profile
                </button>
              </div>

              {/* Trust markers */}
              <div className="pt-6 border-t border-slate-200 flex flex-wrap gap-x-8 gap-y-4 text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#2563EB]" /> MSME Compliant Operator
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#2563EB]" /> 100% Original Hard-copy POD returning
                </div>
              </div>
            </motion.div>

            {/* Right Graphic/Grid Column representing Heavy Truck and Route */}
            <motion.div 
              variants={itemVariants} 
              className="relative flex justify-center items-center"
            >
              <div className="relative w-full max-w-lg">
                {/* Visual crisp shadow borders */}
                <div className="absolute inset-0 rounded-sm border-2 border-[#2563EB]/10 scale-102" />
                
                {/* Main Showcase Image */}
                <div className="relative rounded-sm border border-slate-200 bg-white overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=700" 
                    alt="Angalaeswari Heavy Commercial Tractor-Trailer Driving" 
                    className="w-full h-[320px] object-cover object-center opacity-95 hover:scale-105 transition-transform duration-700 select-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent p-6">
                    <p className="text-white font-bold text-sm tracking-wide">Heavy Tractor-Trailer Transit</p>
                    <p className="text-slate-300 text-xs mt-1">Operating heavy prime movers and truck chassis fleets Pan-India</p>
                  </div>
                </div>

                {/* Overlaid stats card */}
                <div className="absolute -bottom-6 -left-6 bg-white border border-slate-200 p-4 rounded-sm shadow-xl flex items-center gap-3">
                  <div className="bg-[#2563EB] text-white p-2.5 rounded-sm">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-900 font-extrabold text-sm leading-none">2,000+</p>
                    <p className="text-slate-500 text-[10px] uppercase font-bold mt-1">Verified Drivers Network</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Statistics Strip Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="home-stats-strip">
        <div className="bg-white border border-slate-200 rounded-sm shadow-sm p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {COMPAN_STATS.map((stat, idx) => {
              const displayIcon = () => {
                switch (stat.iconName) {
                  case "Award": return <Award className="w-5 h-5" />;
                  case "Users": return <Users className="w-5 h-5" />;
                  case "MapPin": return <Map className="w-5 h-5" />;
                  default: return <FileCheck className="w-5 h-5" />;
                }
              };

              return (
                <div 
                  key={idx}
                  className="space-y-2 border-b sm:border-b-0 pb-6 sm:pb-0 border-slate-100 last:border-b-0 flex flex-col justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-sm bg-[#2563EB]/10 text-[#2563EB]">
                      {displayIcon()}
                    </div>
                    <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest leading-none font-mono">
                      {stat.label}
                    </span>
                  </div>
                  <p className="text-3xl sm:text-4xl font-black font-sans text-slate-950 mt-1 leading-none tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed pt-1">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="home-about-overview">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="rounded-sm border border-slate-200 overflow-hidden shadow-sm relative">
              <img 
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600" 
                alt="Angalaeswari Corporate Logistics" 
                className="w-full h-[280px] sm:h-[340px] object-cover select-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply" />
            </div>
            {/* Absolute badge */}
            <div className="absolute -top-4 -right-4 bg-[#2563EB] text-white text-xs font-extrabold px-4 py-2 rounded-sm shadow-md uppercase font-mono tracking-wider">
              ESTD 2009
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="text-[#2563EB] font-extrabold text-xs uppercase tracking-widest font-mono">Who We Are</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">
              17+ Years of Trusted Commercial Vehicle Movement and Operations in Chennai
            </h2>
            <p className="text-slate-655 text-sm sm:text-base leading-relaxed">
              Founded and managed by proprietor <strong>Mr. A. Marimuthu</strong>, Angalaeswari Transport operates as a premier logistics partner for heavy commercial chassis transportation. Over nearly two decades, we have constructed a vast, verified pool of heavy-duty transport operators to safely navigate new chassis from production lines to multi-city dealer networks.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <span className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> State-of-the-Art Dispatch Controls
              </span>
              <span className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> Registered MSME Small Enterprise
              </span>
              <span className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> Zero Delayed-POD Disputes
              </span>
              <span className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> Pan-India Route Clearance audits
              </span>
            </div>
            <div className="pt-4">
              <button
                onClick={() => setActiveTab("about")}
                className="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-[#2563EB] text-white text-sm font-bold py-3.5 px-6 rounded-sm transition-colors cursor-pointer"
              >
                Learn More About Our Journey <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="bg-slate-50 py-16 border-y border-slate-200" id="home-services-intro">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-[#2563EB] font-extrabold text-xs uppercase tracking-widest font-mono">Our Capability Stack</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">
              Specialized Industrial Transport Solutions
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              We focus on building credibility with our corporate customers through meticulous driver allocation, transit diagnostics, and flawless administrative compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES_DATA.map((service, idx) => (
              <div 
                key={service.id}
                className="bg-white rounded-sm border border-slate-200 p-6 shadow-sm hover:border-[#2563EB]/45 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 bg-[#2563EB]/10 text-[#2563EB] rounded-sm flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <h3 className="font-bold text-slate-900 text-base font-sans">{service.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{service.description}</p>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center text-xs font-bold text-[#2563EB]">
                  <button 
                    onClick={() => setActiveTab("services")}
                    className="flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    View SLA Details <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12" id="home-why-us">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-[#2563EB] font-extrabold text-xs uppercase tracking-widest font-mono">The Angalaeswari Standard</span>
          <h2 className="text-3xl font-black text-slate-905 tracking-tight">
            Why Trusted Brands Partner With Us
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Leading vehicle manufacturers choose Angalaeswari Transport because of our rigorous protocols and strict respect for transit safety, legal compliances, and seamless operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="flex gap-4 items-start p-4 bg-white border border-slate-150 rounded-sm hover:border-[#2563EB]/25 transition-all">
            <div className="p-3 bg-[#2563EB]/10 text-[#2563EB] rounded-sm shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-sm sm:text-base">17+ Years Industry Experience</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">Nearly two decades of transport management keeps us prepared for highway regulations and operational terrains.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start p-4 bg-white border border-slate-150 rounded-sm hover:border-[#2563EB]/25 transition-all">
            <div className="p-3 bg-[#2563EB]/10 text-[#2563EB] rounded-sm shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-905 text-sm sm:text-base">Nationwide Drivers Network</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">Immediate access to a pool of 2000+ verified heavy commercial operators who have been background-checked.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start p-4 bg-white border border-slate-150 rounded-sm hover:border-[#2563EB]/25 transition-all">
            <div className="p-3 bg-[#2563EB]/10 text-[#2563EB] rounded-sm shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-905 text-sm sm:text-base">Timely Delivery Commitment</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">Dynamic route planning and dispatch control room operations allow us to maintain excellent delivery times.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start p-4 bg-white border border-slate-150 rounded-sm hover:border-[#2563EB]/25 transition-all">
            <div className="p-3 bg-[#2563EB]/10 text-[#2563EB] rounded-sm shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-905 text-sm sm:text-base">Professional Coordination</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">Single point of contact for fleet status reports, state entry updates, and operational milestone confirmations.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start p-4 bg-white border border-slate-150 rounded-sm hover:border-[#2563EB]/25 transition-all">
            <div className="p-3 bg-[#2563EB]/10 text-[#2563EB] rounded-sm shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-905 text-sm sm:text-base">Safety-Focused Operations</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">Pre-journey safety briefings, vehicle chassis checks, and mandatory rest periods to protect valuable transits.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start p-4 bg-white border border-slate-150 rounded-sm hover:border-[#2563EB]/25 transition-all">
            <div className="p-3 bg-[#2563EB]/10 text-[#2563EB] rounded-sm shrink-0">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-905 text-sm sm:text-base">Instant POD Return Process</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">Scanned electronic Proof of Delivery copies uploaded within hours, paired with physical hardcopy courier dispatch.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Served Strip */}
      <section className="bg-[#0F172A] text-white py-16" id="home-industries">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-[#2563EB] font-extrabold text-xs uppercase tracking-widest font-mono">Trusted Sectors</span>
            <h2 className="text-3xl font-black text-white tracking-tight leading-tight font-display">
              Industries We Proudly Serve
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Constructing tailored long-haul vehicle solutions for critical enterprise operations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {INDUSTRIES_SERVED.map((ind, idx) => (
              <div 
                key={idx}
                className="bg-slate-900/50 border border-slate-800/60 p-5 rounded-sm flex flex-col justify-between hover:bg-[#2563EB]/5 transition-all"
              >
                <div className="space-y-3">
                  <div className="p-2.5 bg-slate-950 text-[#2563EB] rounded-sm w-fit border border-slate-800">
                    {getIndustryIcon(ind.icon)}
                  </div>
                  <h4 className="font-bold text-white text-sm leading-snug">{ind.name}</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{ind.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Motion Animations Sandbox */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="home-premium-interactive">
        <PremiumCardPlayground />
      </section>

      {/* Final Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="home-cta">
        <div className="bg-[#2563EB] rounded-sm p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-xl text-center md:text-left">
          {/* Subtle background dot details */}
          <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(white 1.5px, transparent 1.5px)", backgroundSize: "24px 24px" }} />
          {/* Subtle decoration vector block */}
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-blue-700/20 pointer-events-none hidden md:block" />

          <div className="max-w-2xl relative z-10 space-y-6">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight font-display">
              Need Reliable Heavy Commercial Vehicle Transportation?
            </h3>
            <p className="text-slate-100 text-sm sm:text-base leading-relaxed">
              Connect directly with our central Chennai dispatch desk for bulk carrier orders, driver mobilization requirements, or custom national route audits.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2 justify-center md:justify-start">
              <button
                onClick={() => setActiveTab("contact")}
                className="bg-[#0F172A] hover:bg-[#0F172A]/90 text-white font-bold text-sm py-3.5 px-8 rounded-sm transition-colors cursor-pointer"
              >
                Submit Transit Inquiry
              </button>
              <a
                href="tel:+919176372334"
                className="inline-flex items-center justify-center gap-2 text-white font-bold text-sm py-3.5 px-6 border border-white/20 hover:border-white/50 rounded-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-white" /> Call Representative
              </a>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

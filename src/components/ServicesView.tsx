import { useState } from "react";
import { SERVICES_DATA } from "../data";
import { Truck, FileCheck, Layers, Briefcase, Check, Sparkles, Navigation, CheckCircle2, ChevronRight, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

export default function ServicesView() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const processSteps = [
    {
      title: "1. Transportation Request",
      sub: "Request Allocation",
      desc: "Manufacturer relays chassis volumes, model specifications, delivery location parameters, and required SLA hours."
    },
    {
      title: "2. Driver Allocation",
      sub: "Operator Verification",
      desc: "Verified heavy-duty operators from our static 2,000+ driver pool are dispatched, equipped with clearances."
    },
    {
      title: "3. Vehicle Movement",
      sub: "Active Highway Transit",
      desc: "Chassis are physically driven or transported along checked routes, backed by route logs."
    },
    {
      title: "4. Delivery Completion",
      sub: "Consignee Signature",
      desc: "Arrival at dealer networks, dealerships, or ports, followed by joint visual vehicle hand-over inspection."
    },
    {
      title: "5. POD Submission",
      sub: "SLA Document Return",
      desc: "Proof of Delivery hardcopies are electronically scanned and couriered within target hours."
    }
  ];

  const getServiceIcon = (name: string) => {
    switch (name) {
      case "Truck": return <Truck className="w-5 h-5 text-[#2563EB]" />;
      case "FileCheck": return <FileCheck className="w-5 h-5 text-[#2563EB]" />;
      case "Layers": return <Layers className="w-5 h-5 text-[#2563EB]" />;
      default: return <Briefcase className="w-5 h-5 text-[#2563EB]" />;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-16 pb-16 font-sans"
      id="services-view-wrapper"
    >
      {/* Intro Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4" id="services-intro">
        <span className="text-[#2563EB] font-extrabold text-xs uppercase tracking-widest font-mono">Our Operational Capabilities</span>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-tight font-display">
          SLA-Driven Heavy Transport Portfolios
        </h2>
        <p className="text-slate-500 text-sm">
          Strict route compliance, pre-journey vehicle diagnostics, and meticulous administrative support customized for commercial vehicle players.
        </p>
      </section>

      {/* Interactive Core services panel */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="services-explorer">
        {/* Left selector menu buttons */}
        <div className="lg:col-span-4 space-y-3">
          <p className="text-xs font-extrabold text-slate-400 uppercase tracking-widest px-1">Logistics Competencies</p>
          {SERVICES_DATA.map((srv, idx) => (
            <button
              key={srv.id}
              onClick={() => setActiveServiceIdx(idx)}
              className={`w-full text-left p-4 rounded-sm border transition-all duration-200 outline-none flex items-center justify-between cursor-pointer ${
                activeServiceIdx === idx
                  ? "bg-[#0F172A] text-white border-[#0F172A] shadow-md"
                  : "bg-white text-slate-650 border-slate-200 hover:border-slate-350 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-sm ${activeServiceIdx === idx ? "bg-[#2563EB] text-white" : "bg-[#2563EB]/10 text-[#2563EB]"}`}>
                  {getServiceIcon(srv.iconName)}
                </div>
                <span className="font-bold text-sm tracking-tight leading-tight">{srv.title.split(" ")[0]} {srv.title.split(" ")[1] || ""}...</span>
              </div>
              <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${activeServiceIdx === idx ? "rotate-90 text-[#2563EB]" : ""}`} />
            </button>
          ))}
        </div>

        {/* Right Active Detail sheet */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-sm overflow-hidden shadow-sm">
          {(() => {
            const current = SERVICES_DATA[activeServiceIdx];
            return (
              <div className="grid grid-cols-1 sm:grid-cols-2" key={current.id}>
                {/* Feature detail block */}
                <div className="p-8 space-y-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="text-[10px] bg-[#2563EB]/10 text-[#2563EB] font-extrabold font-mono uppercase px-2.5 py-1 rounded-sm">
                      Standard Operational Scope
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight font-display">
                      {current.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-555 leading-relaxed">
                      {current.detailedDescription}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-extrabold text-slate-800 uppercase tracking-wider font-sans animate-pulse">Included Service Features</p>
                    <ul className="space-y-2">
                      {current.features.map((feat, fidx) => (
                        <li key={fidx} className="flex items-start gap-2 text-xs text-slate-655 leading-relaxed font-medium">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Image illustration banner */}
                <div className="relative min-h-[260px] bg-slate-900 border-l border-slate-100 hidden sm:block">
                  <img 
                    src={current.image} 
                    alt={current.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-white text-xs font-bold flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-[#2563EB] animate-pulse" /> Rigorous SLAs Enforced</p>
                    <p className="text-slate-300 text-[10px] mt-1">Conducted by hand-picked veteran truckers with stellar highway records.</p>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* Simple Process Timeline board */}
      <section className="bg-slate-50 border border-slate-200 rounded-sm p-6 sm:p-10 space-y-10" id="services-timeline-section">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-[#2563EB] font-extrabold text-xs uppercase tracking-widest font-mono">Our Operational Flow</span>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-1 font-display">The 5-Step Delivery Lifecycle</h3>
            <p className="text-xs text-slate-500 mt-1">Click on each process marker to review our statutory logistics checklist</p>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-[#2563EB] font-bold bg-white px-3 py-1.5 rounded-sm border border-slate-150">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Transparent SLA Verification
          </div>
        </div>

        {/* Timeline Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {processSteps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-4 rounded-sm text-left border transition-all relative ${
                activeStep === idx
                  ? "bg-white border-[#2563EB] shadow-sm"
                  : "bg-white/40 border-slate-200 hover:border-slate-300"
              }`}
            >
              <span className="text-[10px] font-bold text-slate-400 font-mono">STEP 0{idx + 1}</span>
              <p className={`font-sans font-extrabold text-sm mt-1 leading-tight ${activeStep === idx ? "text-[#2563EB]" : "text-slate-800"}`}>
                {step.sub}
              </p>
              {/* Highlight bar inside button */}
              <div className={`h-1 rounded-sm mt-2 transition-all ${activeStep === idx ? "bg-[#2563EB] w-12" : "bg-slate-200 w-6"}`} />
            </button>
          ))}
        </div>

        {/* Selected Step detail */}
        {(() => {
          const detail = processSteps[activeStep];
          return (
            <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center animate-fadeIn">
              <div className="md:col-span-8 space-y-4">
                <span className="text-xs font-extrabold text-[#2563EB] uppercase tracking-widest font-mono">Active Phase Checklist</span>
                <h4 className="text-xl font-bold font-sans text-slate-950">{detail.title}</h4>
                <p className="text-xs sm:text-sm text-slate-655 leading-relaxed">{detail.desc}</p>
                
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-slate-700 pt-2">
                  <span className="flex items-center gap-1"><Check className="w-4 h-4 text-emerald-500" /> GPS Tracked Status</span>
                  <span className="flex items-center gap-1"><Check className="w-4 h-4 text-emerald-500" /> Driver Safety Rest Periods</span>
                  <span className="flex items-center gap-1"><Check className="w-4 h-4 text-emerald-500" /> Legal Waybill Verified</span>
                </div>
              </div>

              <div className="md:col-span-4 bg-slate-50 border border-slate-150 p-5 rounded-sm text-center space-y-3">
                <div className="w-10 h-10 bg-[#2563EB]/15 text-[#2563EB] rounded-sm flex items-center justify-center font-bold mx-auto">
                  0{activeStep + 1}
                </div>
                <p className="text-xs font-bold text-slate-900 uppercase tracking-wider">Estimated Phase Speed</p>
                <p className="text-lg font-black text-slate-800 tracking-tight leading-none">
                  {activeStep === 0 ? "Immediate Response" : activeStep === 1 ? "Within 2 Hours" : activeStep === 2 ? "Transit SLA Dependent" : activeStep === 3 ? "Immediate Handover" : "Within 24 Hours"}
                </p>
                <p className="text-[10px] text-slate-400">Calculated on high-volume manufacturer metrics.</p>
              </div>
            </div>
          );
        })()}
      </section>

      {/* Simple logistics FAQ indicator to solve queries */}
      <section className="space-y-6" id="services-faq">
        <h4 className="text-xl font-bold font-sans text-slate-950 text-center flex items-center justify-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#2563EB]" /> Transit Service FAQs
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="space-y-2 p-5 bg-white border border-slate-200 rounded-sm hover:border-[#2563EB]/35 transition-colors">
            <p className="font-bold text-sm text-slate-900">Are commercial vehicles insured in transit?</p>
            <p className="text-xs text-slate-500 leading-relaxed">Yes, all heavy vehicles operated by our driver relays are covered by standard comprehensive marine transit insurance options to protect assets completely.</p>
          </div>
          <div className="space-y-2 p-5 bg-white border border-slate-200 rounded-sm hover:border-[#2563EB]/35 transition-colors">
            <p className="font-bold text-sm text-slate-900">How do you manage driver replacements on long routes?</p>
            <p className="text-xs text-slate-500 leading-relaxed">We operate strategic driver relays and rest-node coordinates in major national hubs (Mumbai, Nagpur, Delhi), allowing drivers to handover seamlessly.</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

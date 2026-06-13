import IndiaMap from "./IndiaMap";
import { ShieldCheck, Compass, Users, MapPin, Navigation, Map } from "lucide-react";
import { motion } from "motion/react";

export default function OperationsView() {
  const capabilities = [
    {
      title: "Driver Deployment Management",
      desc: "Our pool of over 2,000 commercial operators are vetted, licensed, and continuously briefed. We ensure drivers are matched correctly to heavy vehicle gears (titer chassis, flatbed, multi-unit prime movers).",
      speed: "Continuous Deployment"
    },
    {
      title: "Path Route Diagnostics",
      desc: "Pre-dispatch physical route surveys mapping clearance restrictions, municipal transport limits, toll nodes, and bypass lanes to maximize average velocity.",
      speed: "Conducted Weekly"
    },
    {
      title: "Vehicle Convoy Coordination",
      desc: "Multiple chassis dispatched for the same manufacturer travel in small coordinated groups, headed by an experienced caravan leader with direct cellular contact.",
      speed: "SLA Standardized"
    },
    {
      title: "Delivery Status Tracking",
      desc: "Our central Chennai desk logs transit milestones, communicating direct-to-consignee ETAs with physical route check reports.",
      speed: "Hourly Dispatch Logs"
    },
    {
      title: "Compliant POD Submissions",
      desc: "Physical document validations gathered directly at dealership nodes and digitized immediately. The original paper hardcopy is couriered back under strict targets.",
      speed: "24-48 Hours Completion"
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-16 pb-16"
      id="operations-view-wrapper"
    >
      {/* Intro Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4" id="operations-intro-header">
        <span className="text-blue-600 font-extrabold text-xs uppercase tracking-widest font-mono">National Logistics Footprint</span>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-tight">
          Pan-India Freight Routing Capabilities
        </h2>
        <p className="text-slate-500 text-sm leading-relaxed">
          Through our central Chennai Command Yard, we manage robust transport pathways connecting critical manufacturing facilities to industrial zones across India.
        </p>
      </section>

      {/* Interactive India Map Component Integration */}
      <section id="interactive-map-section">
        <IndiaMap />
      </section>

      {/* Driver Network Highlight Sheet */}
      <section className="bg-slate-900 rounded-3xl p-8 sm:p-12 relative overflow-hidden text-white" id="operations-driver-pool-card">
        {/* Absolute decoration */}
        <div className="absolute right-0 bottom-0 top-0 w-1/4 bg-blue-600/10 rounded-l-full pointer-events-none hidden lg:block" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <span className="bg-blue-600/30 text-blue-300 text-xs font-bold px-3 py-1 rounded-full border border-blue-500/20 w-fit inline-block font-mono">
              The Backbone of Angalaeswari
            </span>
            <h3 className="text-3xl font-black font-sans text-white tracking-tight leading-tight">
              A Verified Force of 2,000+ Professional Road Drivers
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We understand that transporting brand-new commercial vehicle chassis requires exceptional skill and discipline. Our drivers are not temporary day laborers; they are verified, commercial heavy-vehicle operators who have logged extensive mileage across major Indian national corridors.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 text-xs text-slate-400">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Commercial Heavy License Vetted</span>
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Routine Highway Rule Briefings</span>
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Direct-to-control cellular connection</span>
            </div>
          </div>

          <div className="lg:col-span-4 bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center space-y-3">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto">
              <Users className="w-6 h-6" />
            </div>
            <p className="text-xs text-slate-450 uppercase font-bold tracking-wider">Active Operations Pool</p>
            <p className="text-4xl font-black text-white font-mono leading-none">2,000+</p>
            <p className="text-xs text-slate-400 leading-normal">Operators ready for immediate bulk chassis convoy mobilization.</p>
          </div>
        </div>
      </section>

      {/* Operational Capabilities List */}
      <section className="space-y-10" id="operations-capabilities-block">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-blue-600 font-extrabold text-xs uppercase tracking-widest font-mono">Execution Quality Details</span>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Our Operational Capabilities</h3>
          <p className="text-slate-500 text-xs sm:text-sm">We maintain strict control standards to ensure vehicle safety, transit speed, and prompt delivery records.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {capabilities.map((cap, idx) => (
            <div 
              key={idx}
              className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs hover:border-slate-300 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="text-xs font-bold text-blue-600 font-mono">0{idx + 1}</span>
                <h4 className="font-extrabold text-slate-950 text-sm leading-snug">{cap.title}</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">{cap.desc}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 mt-4">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Expected Velocity:</span>
                <span className="text-xs font-bold text-slate-800 mt-0.5 inline-block">{cap.speed}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}

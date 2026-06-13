import { useState, ChangeEvent, FormEvent } from "react";
import { Phone, Mail, MapPin, CheckCircle, Send, ShieldAlert, Sparkles, AlertCircle, FileText } from "lucide-react";
import { motion } from "motion/react";

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    phone: "",
    email: "",
    requirement: "",
    origin: "",
    destination: "",
    vehicleType: "heavy-truck"
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<{
    id: string;
    timestamp: string;
    name: string;
    company: string;
    phone: string;
  } | null>(null);

  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // Minimal client-side verification
    if (!formData.name || !formData.phone || !formData.requirement) {
      setErrorMessage("Please fill out the required Name, Phone, and Transport Requirement fields.");
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable corporate server receipt
    setTimeout(() => {
      const randomId = "ATQ-" + Math.floor(100000 + Math.random() * 900000);
      const now = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
      
      setSubmittedTicket({
        id: randomId,
        timestamp: now,
        name: formData.name,
        company: formData.companyName || "Proprietary Dealer",
        phone: formData.phone
      });
      setIsSubmitting(false);
      
      // Reset form
      setFormData({
        name: "",
        companyName: "",
        phone: "",
        email: "",
        requirement: "",
        origin: "",
        destination: "",
        vehicleType: "heavy-truck"
      });
    }, 1200);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-12 pb-16 font-sans"
      id="contact-view-wrapper"
    >
      {/* Intro Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4" id="contact-intro">
        <span className="text-[#2563EB] font-extrabold text-xs uppercase tracking-widest font-mono">Immediate Logistics Support</span>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-tight font-display">
          Request a Physical Transit Cargo Quote
        </h2>
        <p className="text-slate-500 text-sm leading-relaxed">
          Submit your bulk commercial vehicle shipping requirements below. Our Chennai dispatch operations room will generate matching driver allocations within 2 hours.
        </p>
      </section>

      {/* Main Form and Info Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-panel">
        
        {/* Left Column: Official Contact Card information */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#0F172A] text-white p-6 sm:p-8 rounded-sm border border-slate-800 space-y-6 shadow-sm">
            <h4 className="text-lg font-extrabold text-white tracking-wider uppercase font-sans border-b border-slate-850 pb-3">
              HQ Contact Information
            </h4>

            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="p-2.5 bg-slate-950 text-[#2563EB] rounded-sm border border-slate-800">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Mobile Operator Contact</p>
                  <a href="tel:+919176372334" className="font-extrabold text-sm sm:text-base hover:text-blue-400 text-white mt-1 block">
                    +91 9176372334
                  </a>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">Directly connects with Proprietor Mr. A. Marimuthu</p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="p-2.5 bg-slate-950 text-[#2563EB] rounded-sm border border-slate-800">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Official Email Address</p>
                  <a href="mailto:marimuthu59706@gmail.com" className="font-extrabold text-sm sm:text-base hover:text-blue-400 text-white mt-1 block break-all">
                    marimuthu59706@gmail.com
                  </a>
                  <p className="text-[10px] text-slate-400 mt-1">Available 24/7 for administrative tenders</p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="p-2.5 bg-slate-950 text-[#2563EB] rounded-sm border border-slate-800">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Registered Location</p>
                  <p className="font-bold text-sm text-slate-200 mt-1 leading-relaxed">
                    Chennai, Tamil Nadu, India
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">Serving major highway transit docks state-to-state</p>
                </div>
              </li>
            </ul>

            <div className="pt-4 border-t border-slate-850 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> MSME Registered Enterprise</span>
            </div>
          </div>

          <div className="bg-[#2563EB]/5 border border-slate-200 rounded-sm p-6">
            <h5 className="font-bold text-sm text-[#2563EB] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#2563EB] animate-pulse" /> 2h SLA Guarantee
            </h5>
            <p className="text-xs text-slate-550 mt-2 leading-relaxed">
              Every transport query is processed directly by our central dispatch desk in Chennai. Inquiries are cross-vetted with local highway regulations and fuel averages to generate highly competitive, transparent quotes.
            </p>
          </div>
        </div>

        {/* Right Column: Interactive Form Submission and Ticket Output */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-sm p-6 sm:p-8 shadow-sm">
          {submittedTicket ? (
            <div className="space-y-6 text-center py-6 animate-fadeIn" id="submitted-booking-dialog">
              <div className="w-14 h-14 bg-emerald-150/50 text-emerald-600 rounded-sm flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle className="w-8 h-8 stroke-[2.25]" />
              </div>

              <div className="space-y-2">
                <h4 className="text-2xl font-black text-slate-900">Inquiry Logged Successfully!</h4>
                <p className="text-sm text-slate-535 max-w-md mx-auto">
                  Your freight requirements have been transmitted directly to Angalaeswari's Chennai command desk.
                </p>
              </div>

              {/* Printable Ticket Receipt */}
              <div className="bg-slate-50 rounded-sm border border-slate-150 p-6 max-w-md mx-auto text-left relative overflow-hidden font-mono text-xs text-slate-700 space-y-4">
                <div className="absolute right-0 top-0 w-24 h-24 bg-blue-100/30 pointer-events-none" />
                
                <div className="border-b border-dashed border-slate-200 pb-3 flex justify-between items-center bg-transparent">
                  <div className="flex items-center gap-1 bg-[#0F172A] text-white px-2 py-0.5 rounded-sm text-[10px]">
                    <FileText className="w-3.5 h-3.5 text-blue-400" /> TICKET
                  </div>
                  <span className="font-bold text-[#2563EB]">{submittedTicket.id}</span>
                </div>

                <div className="space-y-2">
                  <p><strong>REPRESENTATIVE:</strong> {submittedTicket.name}</p>
                  <p><strong>ENTERPRISE:</strong> {submittedTicket.company}</p>
                  <p><strong>PHONE REGISTER:</strong> {submittedTicket.phone}</p>
                  <p><strong>TIMESTAMP:</strong> {submittedTicket.timestamp}</p>
                  <p><strong>SLA ALLOCATION:</strong> Direct Quote Generation Underway</p>
                </div>

                <div className="border-t border-dashed border-slate-200 pt-3 text-[10px] text-slate-450 leading-relaxed bg-transparent">
                  *A logistics desk representative will dial +91 {submittedTicket.phone} shortly. Please keep active clearances ready for review.
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setSubmittedTicket(null)}
                  className="bg-[#0F172A] hover:bg-[#0F172A]/90 text-white font-bold text-xs py-3 px-6 rounded-sm cursor-pointer transition-colors"
                >
                  Submit Another Transport Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-6" id="inquiry-form-contact">
              
              <div className="border-b border-slate-100 pb-4">
                <h4 className="text-lg font-bold text-slate-950 font-display">Transport Request Form</h4>
                <p className="text-xs text-slate-400 mt-1">Required fields are marked with an asterisk (*)</p>
              </div>

              {errorMessage && (
                <div className="p-4 bg-rose-50 border border-rose-250 text-rose-800 text-xs rounded-sm flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-extrabold text-slate-705 uppercase tracking-wider mb-2">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-sm border border-slate-200 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB]/40 text-sm font-medium transition-colors bg-slate-50/20"
                  />
                </div>

                <div>
                  <label htmlFor="companyName" className="block text-xs font-extrabold text-slate-705 uppercase tracking-wider mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="e.g. Commercial Dealership"
                    className="w-full px-4 py-3 rounded-sm border border-slate-200 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB]/40 text-sm font-medium transition-colors bg-slate-50/20"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-extrabold text-slate-705 uppercase tracking-wider mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full px-4 py-3 rounded-sm border border-slate-200 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB]/40 text-sm font-medium transition-colors bg-slate-50/20"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-extrabold text-slate-705 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="e.g. representative@email.com"
                    className="w-full px-4 py-3 rounded-sm border border-slate-200 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB]/40 text-sm font-medium transition-colors bg-slate-50/20"
                  />
                </div>

                <div>
                  <label htmlFor="origin" className="block text-xs font-extrabold text-slate-705 uppercase tracking-wider mb-2">
                    Origin (Start City)
                  </label>
                  <input
                    type="text"
                    id="origin"
                    name="origin"
                    value={formData.origin}
                    onChange={handleInputChange}
                    placeholder="e.g. Chennai Assembly Yard"
                    className="w-full px-4 py-3 rounded-sm border border-slate-200 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB]/40 text-sm font-medium transition-colors bg-slate-50/20"
                  />
                </div>

                <div>
                  <label htmlFor="destination" className="block text-xs font-extrabold text-slate-705 uppercase tracking-wider mb-2">
                    Destination City
                  </label>
                  <input
                    type="text"
                    id="destination"
                    name="destination"
                    value={formData.destination}
                    onChange={handleInputChange}
                    placeholder="e.g. Delhi NCR Depot"
                    className="w-full px-4 py-3 rounded-sm border border-slate-200 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB]/40 text-sm font-medium transition-colors bg-slate-50/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="vehicleType" className="block text-xs font-extrabold text-slate-705 uppercase tracking-wider mb-2">
                  Transport Cargo classification
                </label>
                <select
                  id="vehicleType"
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-sm border border-slate-200 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB]/40 text-sm font-medium transition-colors bg-slate-100/50 font-sans"
                >
                  <option value="heavy-truck">Heavy Commercial Truck (Multi-axle chassis)</option>
                  <option value="prime-mover">Prime Mover / Tractor Heads</option>
                  <option value="flatbed-trailer">Flatbed / Drop-side Trailer movement</option>
                  <option value="bulk-fleet">Multiple Chassis Relocation Convoy</option>
                  <option value="general-logistics">General Coordinated Cargo Logistics</option>
                </select>
              </div>

              <div>
                <label htmlFor="requirement" className="block text-xs font-extrabold text-slate-705 uppercase tracking-wider mb-2">
                  Cargo Description &amp; Specific Requirements *
                </label>
                <textarea
                  id="requirement"
                  name="requirement"
                  required
                  rows={4}
                  value={formData.requirement}
                  onChange={handleInputChange}
                  placeholder="Tell us about the vehicle chassis models, volume schedules, desired delivery timelines, or POD returning requirements..."
                  className="w-full px-4 py-3 rounded-sm border border-slate-200 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB]/40 text-sm font-medium transition-colors bg-slate-50/20"
                ></textarea>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#2563EB] hover:bg-[#2563EB]/95 disabled:bg-blue-300 text-white font-sans font-bold text-sm py-4 px-6 rounded-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Allocating Command Desk Link...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Submit Transport Inquiry
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Corporate Trust Banner */}
      <section className="bg-slate-50 border border-slate-200 rounded-sm p-6 sm:p-8 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-6" id="contact-verification-banner">
        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <div className="p-3 bg-white text-emerald-600 rounded-sm border border-slate-150">
            <CheckCircle className="w-6 h-6 stroke-[2.25]" />
          </div>
          <div>
            <h5 className="font-extrabold text-slate-900 text-base">Direct Proprietor Escalation Route</h5>
            <p className="text-xs text-slate-500 mt-1 max-w-md">Our proprietor Mr. A. Marimuthu oversees high-volume dispatch quotes personally to secure competitive pricing.</p>
          </div>
        </div>

        <div className="flex gap-3">
          <a
            href="tel:+919176372334"
            className="bg-[#0F172A] hover:bg-[#0F172A]/90 text-white font-bold text-xs py-3 px-6 rounded-sm transition-colors"
          >
            Call +91 9176372334
          </a>
        </div>
      </section>

      {/* Floating WhatsApp Action Button */}
      {/* Positioned dynamically inside viewport and pinned with excellent contrast */}
      <div 
        className="fixed bottom-6 right-6 z-[100] group shadow-2xl"
        id="floating-whatsapp-action"
      >
        <a
          href="https://wa.me/919176372334?text=Hello%20Angalaeswari%20Transport,%20I%20am%20interested%20in%20obtaining%20a%2520quote%20for%20heavy%20commercial%20vehicle%20transportation."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-xs pl-3.5 pr-4 py-3.5 rounded-sm transition-all relative border border-emerald-500/30"
          title="Chat directly with transport team"
        >
          {/* Pulsing online marker */}
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-sm bg-red-500 border-2 border-white flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-sm bg-white animate-ping" />
          </span>

          <svg 
            viewBox="0 0 24 24" 
            className="w-5 h-5 fill-white"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-4.846c1.6.95 3.1 1.455 4.816 1.457 5.428 0 9.845-4.414 9.848-9.847.002-2.63-1.02-5.101-2.871-6.955C16.536 1.957 14.07 1.93 11.45 1.93c-5.43 0-9.851 4.415-9.855 9.85-.001 1.765.463 3.491 1.344 5.011l-.974 3.56 3.652-.958zm13.107-7.234c-.267-.134-1.584-.78-1.829-.87-.245-.09-.423-.134-.601.134-.178.268-.69.87-.846 1.048-.156.179-.311.201-.578.067-.267-.134-1.13-.417-2.152-1.328-.795-.71-1.332-1.587-1.488-1.854-.156-.268-.017-.413.116-.547.12-.12.267-.312.4-.469.134-.156.178-.268.267-.446.09-.178.045-.335-.022-.469-.067-.134-.601-1.45-.823-1.984-.216-.52-.433-.45-.601-.458-.156-.006-.334-.006-.512-.006s-.467.067-.712.335c-.245.268-.936.915-.936 2.229 0 1.314.956 2.584 1.09 2.763.134.179 1.882 2.874 4.559 4.027.637.275 1.134.439 1.522.562.64.203 1.222.174 1.682.105.513-.077 1.584-.648 1.807-1.272.222-.624.222-1.16.155-1.272-.066-.111-.245-.178-.512-.312z" />
          </svg>
          
          <div className="flex flex-col text-left">
            <span className="text-[9px] text-emerald-200 font-mono tracking-widest leading-none">WhatsApp</span>
            <span className="text-xs font-black mt-0.5">Operator Chat</span>
          </div>
        </a>
      </div>
    </motion.div>
  );
}

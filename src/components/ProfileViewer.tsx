import { useState } from "react";
import { Copy, Check, FileCheck, Award, Printer, Shield, Eye, Download, Info } from "lucide-react";

export default function ProfileViewer() {
  const [copied, setCopied] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);

  const corporateDetails = [
    { label: "Entity Name", value: "ANGALAESWARI TRANSPORT" },
    { label: "Constitution Type", value: "Proprietorship Firm" },
    { label: "Founder / Proprietor", value: "Mr. A. Marimuthu" },
    { label: "Founded Year", value: "2009 (17+ Years of Active Operational Strength)" },
    { label: "MSME Classification", value: "Micro Service Enterprise" },
    { label: "Udyam Registration", value: "UDYAM-TN-02-008XXXX (Registered in Chennai)" },
    { label: "Operational HQ", value: "Chennai, Tamil Nadu, India" },
    { label: "Primary Activity", value: "Heavy Commercial Chassis Movements & Logistics Support Services" },
    { label: "Primary Bank Accounts", value: "State Bank of India (SBI) / ICICI Bank" },
    { label: "Driver Pool size", value: "2,000+ Verified Professional Road Drivers" }
  ];

  const handleCopyProfile = () => {
    const text = corporateDetails.map(d => `${d.label}: ${d.value}`).join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadProfile = () => {
    setDownloadProgress(10);
    const intervals = [30, 60, 90, 100];
    
    intervals.forEach((progress, idx) => {
      setTimeout(() => {
        setDownloadProgress(progress);
        if (progress === 100) {
          // Trigger actual text payload file download representation of company brochure
          const brochurePayload = `
============================================================
           ANGALAESWARI TRANSPORT - CORPORATE PROFILE       
============================================================
              "Driven by Experience. Powered by Reliability"
------------------------------------------------------------
A Chennai-based heavy commercial vehicle transportation and 
logistics enterprise with 17+ years of experience across India.

[1] CORPORATE INFORMATION
------------------------
Entity Name: ANGALAESWARI TRANSPORT
Proprietor: Mr. A. Marimuthu
Operations Hubs: Chennai, Mumbai, Delhi, Kolkata, Bangalore
MSME Status: Government of India Registered Enterprise
Primary Activity: Heavy Vehicle Chassis Driveway & Fleet Logistics

[2] KEY LOGISTICS STRENGTHS
------------------------
• 2000+ Verified Commercial Truck Drivers
• Pan-India Delivery Route Capabilities 
• Full-cycle Proof of Delivery (POD) Documentation Compliance
• Dedicated SLA and Highway Emergency Support Team

[3] CONTACT REPRESENTATIVES
------------------------
Mobile: +91 9176372334
Email: marimuthu59706@gmail.com
Primary Office: Chennai, Tamil Nadu, India

Thank you for your trusted transport partnership.
============================================================
          `;
          const element = document.createElement("a");
          const file = new Blob([brochurePayload], {type: 'text/plain'});
          element.href = URL.createObjectURL(file);
          element.download = "Angalaeswari_Transport_Profile.txt";
          document.body.appendChild(element);
          element.click();
          document.body.removeChild(element);
          
          setTimeout(() => setDownloadProgress(null), 1500);
        }
      }, (idx + 1) * 300);
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" id="profile-details-sheet">
      <div className="bg-slate-900 text-white p-8 relative">
        <div className="absolute right-6 top-6 opacity-10">
          <Shield className="w-32 h-32 text-white" />
        </div>
        <div className="max-w-3xl relative z-10">
          <span className="bg-blue-600/20 text-blue-300 text-xs font-bold px-3 py-1.5 rounded-full border border-blue-500/20">
            Official Registrar Dashboard
          </span>
          <h3 className="text-3xl font-black font-sans tracking-tight mt-3 text-white">Angalaeswari Transport Profile</h3>
          <p className="text-slate-300 text-sm mt-2 max-w-lg leading-relaxed">
            Registered with the Ministry of Micro, Small and Medium Enterprises (MSME), Government of India. Providing stable heavy transport nationwide since 2009.
          </p>
        </div>
      </div>

      <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: Key Highlight list */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <h4 className="text-base font-extrabold text-slate-950 uppercase tracking-wider">
              Statutory &amp; Enterprise Register
            </h4>
            <div className="flex gap-2">
              <button
                onClick={handleCopyProfile}
                className="flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors"
                title="Copy details to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy Register
                  </>
                )}
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors hidden sm:flex"
              >
                <Printer className="w-3.5 h-3.5" /> Print Page
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {corporateDetails.map((detail, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-xl bg-slate-50/50 border border-slate-100 flex flex-col justify-between"
              >
                <span className="text-xs font-semibold text-slate-400 capitalize">{detail.label}</span>
                <span className="text-sm font-bold text-slate-800 mt-1 leading-normal">{detail.value}</span>
              </div>
            ))}
          </div>

          <div className="p-4 bg-amber-50/60 border border-amber-200/50 rounded-xl flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-800 leading-relaxed">
              <strong>Enterprise Integrity Assurance:</strong> All registration data and representative logs listed above comply with MSME statutory guidelines. Hard copies of the government certificate and credit ratings can be produced upon customer request for formal vendor onboarding tenders.
            </div>
          </div>
        </div>

        {/* Right column: Action Board / Download Mockup */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-150 text-center">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <FileCheck className="w-6 h-6" />
            </div>
            
            <h5 className="font-extrabold text-slate-900 text-base">Corporate Brochure</h5>
            <p className="text-xs text-slate-400 mt-1.5 max-w-[220px] mx-auto leading-relaxed">
              Export high-fidelity text file representing the formal operational scope and founder profile.
            </p>

            <div className="mt-6 space-y-3">
              <button
                onClick={handleDownloadProfile}
                disabled={downloadProgress !== null}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {downloadProgress !== null ? (
                  <span>Generating Brochure ({downloadProgress}%)</span>
                ) : (
                  <>
                    <Download className="w-4 h-4" /> Download Company PDF/TXT
                  </>
                )}
              </button>
              
              <button
                onClick={() => {
                  const specWindow = window.open("", "_blank");
                  if (specWindow) {
                    specWindow.document.write(`
                      <html>
                        <head><title>Angalaeswari Transport Profile Copy</title></head>
                        <body style="font-family: sans-serif; padding: 40px; color: #1e293b;">
                          <h2>Angalaeswari Transport</h2>
                          <p><strong>Driven by Experience. Powered by Reliability.</strong></p>
                          <hr style="border: 1px solid #e2e8f0;"/>
                          <h3>Statutory Corporate Records:</h3>
                          <ul>
                            ${corporateDetails.map(d => `<li><strong>${d.label}:</strong> ${d.value}</li>`).join("")}
                          </ul>
                          <p style="font-size: 11px; color: #94a3b8; margin-top: 40px;">Printed directly from Web Dashboard.</p>
                        </body>
                      </html>
                    `);
                    specWindow.document.close();
                    specWindow.print();
                  }
                }}
                className="w-full text-slate-650 hover:text-slate-900 font-bold text-xs py-2 px-4 hover:underline"
              >
                Or preview in printable tab
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6">
            <div className="flex items-center gap-2 text-blue-800 font-bold text-sm mb-3">
              <Award className="w-4 h-4 text-blue-600" /> 17+ Years of Credibility:
            </div>
            <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <li className="flex items-start gap-1.5">
                <span className="text-blue-500 font-bold">✔</span> Verified Proof-of-delivery timelines
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-blue-500 font-bold">✔</span> Reputable commercial vehicle dealer transits
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-blue-500 font-bold">✔</span> Zero pending regulatory disputes
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-blue-500 font-bold">✔</span> Complete compliance with E-Way and tax guidelines
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import AboutView from "./components/AboutView";
import ServicesView from "./components/ServicesView";
import OperationsView from "./components/OperationsView";
import ProfileViewer from "./components/ProfileViewer";
import ContactView from "./components/ContactView";
import { Compass, Phone, ArrowUp, AlertCircle, FileCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height to trigger floating back-to-top buttons
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Render correct view based on navigation tab selection
  const renderActiveContent = () => {
    switch (activeTab) {
      case "about":
        return <AboutView />;
      case "services":
        return <ServicesView />;
      case "operations":
        return <OperationsView />;
      case "profile":
        return <ProfileViewer />;
      case "contact":
        return <ContactView />;
      default:
        return <HomeView setActiveTab={setActiveTab} />;
    }
  };

  const getTabTitle = () => {
    switch (activeTab) {
      case "about": return "About Our Enterprise";
      case "services": return "Logistics Services";
      case "operations": return "Nationwide Networks";
      case "profile": return "MSME Registered Profile";
      case "contact": return "Contact & Inquiries";
      default: return "Driven by Experience. Powered by Reliability.";
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans antialiased selection:bg-blue-600/10 selection:text-blue-750">
      {/* Sticky Navigation Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Corporate Content Jumbotron / Stage spacing */}
      <main className="flex-grow">
        {/* Dynamic Inner Hero Headers for secondary pages (similar to DHL standard layout) */}
        {activeTab !== "home" && (
          <div className="bg-slate-50 border-b border-slate-200/60 py-12 mb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  {/* Tab crumbs */}
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">
                    <span>Angalaeswari</span>
                    <span>➔</span>
                    <span className="text-blue-600">{activeTab}</span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2 font-sans">
                    {getTabTitle()}
                  </h1>
                </div>

                <div className="flex items-center gap-3">
                  <a 
                    href="tel:+919176372334"
                    className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-bold text-xs px-4 py-2.5 rounded-lg shadow-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-600" /> +91 9176372334
                  </a>
                  <button
                    onClick={() => setActiveTab("contact")}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-lg shadow-md transition-all hover:-translate-y-0.5"
                  >
                    Quick Quote
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic content rendering frame */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
            >
              {renderActiveContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Sticky Scroll to Top button for deep page browsing */}
      {showScrollTop && (
        <button
          onClick={handleScrollTop}
          className="fixed bottom-6 left-6 z-50 bg-slate-900 hover:bg-slate-950 text-white p-3 rounded-full shadow-2xl transition-all duration-300 border border-slate-800 focus:outline-[3.5] outline-none scale-100 hover:scale-105"
          title="Scroll back to top"
          id="scroll-to-top-button"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.25]" />
        </button>
      )}

      {/* Beautiful Corporate Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}

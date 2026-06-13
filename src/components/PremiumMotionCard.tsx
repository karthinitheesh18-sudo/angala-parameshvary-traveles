import { useRef, useState, MouseEvent, ReactNode } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "motion/react";
import { Sparkles, ArrowUpRight, Compass, Shield, Zap } from "lucide-react";

interface PremiumMotionCardProps {
  title: string;
  subtitle?: string;
  description: string;
  badge?: string;
  glowColor?: string; // Hex or rgb string, e.g., "#2563EB"
  imageUrl?: string;
  icon?: ReactNode;
  accentText?: string;
  onClick?: () => void;
  className?: string;
}

export function PremiumMotionCard({
  title,
  subtitle,
  description,
  badge,
  glowColor = "#2563EB",
  imageUrl,
  icon,
  accentText,
  onClick,
  className = "",
}: PremiumMotionCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse vector tracking for 3D tilt & cursor follow offsets
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for high-end organic physics feel
  const springConfig = { stiffness: 120, damping: 18, mass: 1 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), springConfig);

  // Card translation following the cursor slightly (depth interaction)
  const translateX = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), springConfig);
  const translateY = useSpring(useTransform(y, [-0.5, 0.5], [-8, 8]), springConfig);

  // Layered parallax offsets (individual layers shift independently for 3D depth)
  const parallaxIconX = useSpring(useTransform(x, [-0.5, 0.5], [-14, 14]), springConfig);
  const parallaxIconY = useSpring(useTransform(y, [-0.5, 0.5], [-14, 14]), springConfig);
  
  const parallaxTextX = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), springConfig);
  const parallaxTextY = useSpring(useTransform(y, [-0.5, 0.5], [-5, 5]), springConfig);

  const parallaxBgX = useSpring(useTransform(x, [-0.5, 0.5], [8, -8]), springConfig);
  const parallaxBgY = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), springConfig);

  // Metallic reflection look (sweeping light glare coords)
  const glareX = useTransform(x, [-0.5, 0.5], ["-20%", "120%"]);
  const glareY = useTransform(y, [-0.5, 0.5], ["-20%", "120%"]);
  const glareOpacity = useSpring(useTransform(x, (val) => (val === 0 ? 0 : 0.4)), springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Normalize coordinates between -0.5 and 0.5
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <div
      style={{ perspective: 1200 }}
      className={`relative select-none ${className}`}
      id={`premium-card-${title.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={{
          rotateX,
          rotateY,
          translateX,
          translateY,
          transformStyle: "preserve-3d",
        }}
        // Elegant entrance animation paired with slow floating offset loop
        initial={{ opacity: 0, y: 30 }}
        animate={{
          opacity: 1,
          y: isHovered ? -8 : 0,
        }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`relative w-full h-full p-6 bg-[#0F172A]/85 backdrop-blur-xl border border-slate-800/80 rounded-2xl cursor-pointer group overflow-hidden transition-shadow duration-500`}
      >
        {/* Soft dynamic glow underlying gradient */}
        <div
          className="absolute inset-0 transition-opacity duration-700 pointer-events-none opacity-0 group-hover:opacity-100"
          style={{
            background: `radial-gradient(800px circle at var(--x, 50%) var(--y, 50%), ${glowColor}15, transparent 40%)`,
          }}
        />

        {/* Ambient background soft glow drop filter shadow */}
        <div 
          className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none filter blur-xl"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${glowColor}2b, transparent 65%)`,
            zIndex: -1,
          }}
        />

        {/* Parallax background image when provided */}
        {imageUrl && (
          <div className="absolute inset-0 overflow-hidden rounded-2xl z-0 pointer-events-none">
            <motion.img
              src={imageUrl}
              alt={title}
              style={{
                x: parallaxBgX,
                y: parallaxBgY,
              }}
              animate={{
                scale: isHovered ? 1.08 : 1.01,
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full h-full object-cover opacity-25 group-hover:opacity-40 transition-opacity duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/80 to-[#1E293B]/20" />
          </div>
        )}

        {/* Metallic glassmorphism sheen reflection sweep overlay */}
        <motion.div
          style={{
            left: glareX,
            top: glareY,
            opacity: glareOpacity,
          }}
          className="absolute w-[200%] h-[200%] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none mix-blend-overlay rotate-[15deg]"
        />

        {/* Floating background noise microgrid for futuristic high-tech texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b20_1px,transparent_1px),linear-gradient(to_bottom,#1e293b20_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none rounded-2xl" />

        {/* Content Structure Layer */}
        <div className="relative z-10 h-full flex flex-col justify-between space-y-6" style={{ transform: "translateZ(30px)" }}>
          {/* Header Row */}
          <div className="flex justify-between items-start">
            {/* Parallax icon shift */}
            <motion.div
              style={{
                x: parallaxIconX,
                y: parallaxIconY,
                transformStyle: "preserve-3d",
              }}
              className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-slate-100 flex items-center justify-center shadow-lg group-hover:border-blue-500/30 transition-colors duration-500"
            >
              {icon || <Compass className="w-5 h-5 text-blue-400" />}
            </motion.div>

            {badge && (
              <span className="text-[9px] font-mono uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-0.5 rounded-sm font-extrabold tracking-widest shadow-inner">
                {badge}
              </span>
            )}
          </div>

          {/* Texts Section */}
          <motion.div
            style={{
              x: parallaxTextX,
              y: parallaxTextY,
            }}
            className="space-y-2 flex-grow flex flex-col justify-end"
          >
            {subtitle && (
              <span className="text-[10px] uppercase tracking-widest font-mono text-blue-400 font-extrabold block">
                {subtitle}
              </span>
            )}
            <h4 className="text-lg font-black text-white tracking-tight leading-snug group-hover:text-blue-300 transition-colors duration-300 font-display">
              {title}
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed font-sans mt-1">
              {description}
            </p>
          </motion.div>

          {/* Call to action Accent footer inside card */}
          {accentText && (
            <div className="flex items-center justify-between pt-4 border-t border-slate-800/40 text-xs font-bold font-mono">
              <span className="text-slate-500 group-hover:text-blue-400/90 transition-colors">{accentText}</span>
              <motion.div
                animate={{ x: isHovered ? 4 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="text-blue-400"
              >
                <ArrowUpRight className="w-4 h-4" />
              </motion.div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

// Interactive gallery and playground demonstrating state of the art motion curves
export function PremiumCardPlayground() {
  const [selectedEffect, setSelectedEffect] = useState<"all" | "float" | "rotate" | "parallax">("all");

  const cardData = [
    {
      title: "Tactical Mobile Crane Fleet",
      subtitle: "Operations Module 01",
      description: "24/7 direct-drive allocation for heavy overhead cranes with tailored highway logs.",
      badge: "Heavy Chassis",
      imageUrl: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=600",
      icon: <Zap className="w-5 h-5 text-amber-400" />,
      accent: "Active SLA: 48 Hours",
      glow: "#F59E0B",
    },
    {
      title: "Multi-axle Prime Movers",
      subtitle: "Operations Module 02",
      description: "Direct chassis handling for commercial multi-wheel heads originating from Chennai.",
      badge: "High Tech",
      imageUrl: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=600",
      icon: <Compass className="w-5 h-5 text-blue-400" />,
      accent: "Original Hardcopy POD",
      glow: "#2563EB",
    },
    {
      title: "Armed Escort Convoys",
      subtitle: "Security Shield",
      description: "Statutory highway route audits, security clearings, and vehicle health reports.",
      badge: "Insured Guard",
      imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600",
      icon: <Shield className="w-5 h-5 text-emerald-400" />,
      accent: "Zero Liability Limit",
      glow: "#10B981",
    },
  ];

  return (
    <div className="space-y-12 py-8" id="premium-animation-playground">
      {/* Visual Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-blue-600/10 text-blue-600 font-extrabold text-xs px-3.5 py-1.5 rounded-sm uppercase tracking-widest font-mono">
            <Sparkles className="w-3.5 h-3.5 animate-spin" /> Advanced Cinematic Sandbox
          </span>
          <h3 className="text-3xl font-black text-slate-900 tracking-tight mt-3 font-display">
            Interactive Physics-Based Node Array
          </h3>
          <p className="text-xs text-slate-500 mt-2 max-w-xl">
            Test our premium spring-loaded gesture engine. Move your mouse or cursor over each card to experience organic parallax depth maps and dynamic light sweeps.
          </p>
        </div>

        {/* Filter buttons to isolate specific components or interactions */}
        <div className="flex flex-wrap gap-2">
          {(["all", "float", "rotate", "parallax"] as const).map((effect) => (
            <button
              key={effect}
              onClick={() => setSelectedEffect(effect)}
              className={`px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider font-mono border transition-all cursor-pointer ${
                selectedEffect === effect
                  ? "bg-[#0F172A] text-white border-[#0F172A] shadow-md scale-102"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-350"
              }`}
            >
              {effect === "all" ? "Master Mix" : `${effect} mode`}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Card Grid using 3D motion layouts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cardData.map((card, idx) => {
          // Adjust options depending on filter selected
          const activeGlow = selectedEffect === "float" ? "#2563EB" : card.glow;
          const isParallaxOnly = selectedEffect === "parallax";

          return (
            <motion.div
              key={idx}
              // Gentle float stagger if selected
              animate={selectedEffect === "float" || selectedEffect === "all" ? {
                y: [0, idx % 2 === 0 ? -12 : -8, 0],
              } : {}}
              transition={{
                duration: idx % 2 === 0 ? 5.5 : 4.8,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "reverse",
              }}
            >
              <PremiumMotionCard
                title={card.title}
                subtitle={isParallaxOnly ? "Deep Parallax Enabled" : card.subtitle}
                description={card.description}
                badge={card.badge}
                imageUrl={card.imageUrl}
                icon={card.icon}
                accentText={card.accent}
                glowColor={activeGlow}
                className="h-[380px]"
              />
            </motion.div>
          );
        })}
      </div>

      {/* Dynamic Technical Overlay Card in Glassmorphism explaining properties */}
      <div className="bg-slate-50 border border-slate-200 rounded-sm p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-8 space-y-4">
          <span className="text-xs font-extrabold text-[#2563EB] uppercase tracking-widest font-mono">
            Cinematic Interaction Log
          </span>
          <h4 className="text-xl font-bold font-sans text-slate-900 leading-snug">
            Zero Glitter, No Audio Overlays, Pure Vector Precision
          </h4>
          <p className="text-xs sm:text-sm text-slate-655 leading-relaxed">
            Our specialized custom animation engine operates directly on CSS 3D matrix properties using spring models built upon real mass, damping, and tension equations. Parallax offsets are layered dynamically according to mouse proximity to yield beautiful architectural depths without affecting core site performance or layout margins.
          </p>
        </div>

        <div className="md:col-span-4 bg-white border border-slate-200 p-5 rounded-sm space-y-3">
          <div className="flex justify-between items-center text-xs font-mono text-slate-500 border-b border-slate-100 pb-2">
            <span>Rotational Angle Limit</span>
            <span className="font-bold text-[#2563EB]">12° Absolute</span>
          </div>
          <div className="flex justify-between items-center text-xs font-mono text-slate-500 border-b border-slate-100 pb-2">
            <span>Physics Damping Offset</span>
            <span className="font-bold text-emerald-600">18 units</span>
          </div>
          <div className="flex justify-between items-center text-xs font-mono text-slate-500 pb-1">
            <span>GPU Hardware Accel</span>
            <span className="font-bold text-blue-600">WebGL & GPU Layered</span>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { OPERATIONAL_HUBS, POPULAR_ROUTES } from "../data";
import { Compass, Clock, MapPin, CheckCircle, Navigation } from "lucide-react";
import { motion } from "motion/react";

export default function IndiaMap() {
  const [selectedHub, setSelectedHub] = useState<string | null>("chennai");
  const [activeRoute, setActiveRoute] = useState<string | null>("route-1");

  // Relative SVG layout coordinates representing India geographic outline
  const hubCoords: Record<string, { x: number; y: number; code: string }> = {
    chennai: { x: 220, y: 390, code: "MAA" },
    mumbai: { x: 120, y: 280, code: "BOM" },
    delhi: { x: 170, y: 120, code: "DEL" },
    kolkata: { x: 320, y: 230, code: "CCU" },
    hyderabad: { x: 195, y: 310, code: "HYD" },
    bangalore: { x: 180, y: 380, code: "BLR" },
    ahmedabad: { x: 100, y: 210, code: "AMD" },
    pune: { x: 130, y: 300, code: "PNQ" }
  };

  const getActiveRouteDetails = () => {
    return POPULAR_ROUTES.find(r => r.id === activeRoute) || POPULAR_ROUTES[0];
  };

  const currentRoute = getActiveRouteDetails();

  return (
    <div className="bg-white rounded-sm border border-slate-200 shadow-sm overflow-hidden" id="operational-map-container">
      <div className="bg-slate-50 border-b border-slate-200 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="bg-[#2563EB]/10 text-[#2563EB] text-xs font-bold px-2.5 py-1 rounded-sm flex items-center gap-1.5 w-fit">
            <Compass className="w-3.5 h-3.5 text-[#2563EB] animate-spin" /> Live Transit Simulation Grid
          </span>
          <h3 className="text-xl font-bold font-sans text-slate-900 mt-2 font-display">Nationwide Operational Network</h3>
          <p className="text-xs text-slate-500 mt-1">Select a popular cargo terminal to review delivery SLAs and routes</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {POPULAR_ROUTES.map((route) => (
            <button
              key={route.id}
              onClick={() => {
                setActiveRoute(route.id);
                const destMap: Record<string, string> = {
                  "Mumbai, MH": "mumbai",
                  "Delhi NCR": "delhi",
                  "Kolkata, WB": "kolkata",
                  "Bangalore, KA": "bangalore",
                  "Pune, MH": "pune",
                  "Ahmedabad, GJ": "ahmedabad"
                };
                const key = destMap[route.to] || "chennai";
                setSelectedHub(key);
              }}
              className={`px-3 py-1.5 rounded-sm text-xs font-bold transition-all border ${
                activeRoute === route.id
                  ? "bg-[#2563EB] text-white border-[#2563EB] shadow-sm"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              MAA ➔ {route.to.split(",")[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* SVG Interactive Map */}
        <div className="lg:col-span-7 flex justify-center bg-slate-950 p-6 rounded-sm relative border border-slate-800 overflow-hidden min-h-[460px]">
          {/* Subtle Grid overlay for technical high-end logistics dashboard look */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 pointer-events-none" />

          {/* Ocean visual references */}
          <div className="absolute bottom-6 left-12 text-[10px] uppercase tracking-widest font-mono text-slate-650">
            Arabian Sea
          </div>
          <div className="absolute bottom-6 right-16 text-[10px] uppercase tracking-widest font-mono text-slate-650">
            Bay of Bengal
          </div>

          <svg 
            viewBox="0 0 420 480" 
            className="w-full max-w-[390px] h-auto z-10 select-none"
            id="india-routes-svg"
          >
            {/* Outline placeholder elements representing Indian Peninsula borders styled elegantly */}
            <path 
              d="M 170,40 L 210,48 L 220,70 L 280,105 L 340,110 L 320,150 L 380,190 L 340,240 L 290,260 L 250,330 L 230,370 L 220,440 L 205,450 L 175,410 L 160,370 L 130,330 L 115,280 L 105,250 L 80,240 L 65,225 L 85,180 L 115,150 L 150,110 L 160,70 Z" 
              className="fill-slate-900/60 stroke-slate-800/80 stroke-[2] line-join"
            />

            {/* Inactive Connection Roads / Highway network lines */}
            {OPERATIONAL_HUBS.map((hub) => {
              if (hub.isOrigin) return null;
              const coords = hubCoords[hub.id];
              const originCoords = hubCoords.chennai;
              if (!coords) return null;
              
              return (
                <line
                  key={`bg-line-${hub.id}`}
                  x1={originCoords.x}
                  y1={originCoords.y}
                  x2={coords.x}
                  y2={coords.y}
                  className="stroke-slate-800 stroke-[1.5] stroke-dasharray-[4,4] opacity-50"
                />
              );
            })}

            {/* Highlighted active route shipping lines */}
            {OPERATIONAL_HUBS.map((hub) => {
              if (hub.isOrigin) return null;
              const destName = hub.name.split(" ")[0]; // "Mumbai Terminal" -> "Mumbai"
              const isSelectedDest = currentRoute.to.toLowerCase().includes(destName.toLowerCase());
              if (!isSelectedDest) return null;

              const coords = hubCoords[hub.id];
              const originCoords = hubCoords.chennai;
              if (!coords) return null;

              return (
                <g key={`active-route-grp-${hub.id}`}>
                  {/* Glowing background line */}
                  <line
                    x1={originCoords.x}
                    y1={originCoords.y}
                    x2={coords.x}
                    y2={coords.y}
                    className="stroke-blue-500/30 stroke-[6] stroke-linecap-round"
                  />
                  {/* Solid path line */}
                  <line
                    x1={originCoords.x}
                    y1={originCoords.y}
                    x2={coords.x}
                    y2={coords.y}
                    className="stroke-[#2563EB] stroke-[2.5] stroke-linecap-round stroke-dasharray-[6]"
                  />
                  {/* Pulse driver truck travel circle along route */}
                  <circle r="4.5" className="fill-blue-400 stroke-white stroke-[1.5] shadow-lg">
                    <animateMotion 
                      dur="3.2s" 
                      repeatCount="indefinite"
                      path={`M ${originCoords.x},${originCoords.y} L ${coords.x},${coords.y}`} 
                    />
                  </circle>
                </g>
              );
            })}

            {/* Chennai anchor (HQ) point */}
            <g className="cursor-pointer" onClick={() => setSelectedHub("chennai")}>
              <circle cx={hubCoords.chennai.x} cy={hubCoords.chennai.y} r="14" className="fill-[#2563EB]/20 animate-ping" />
              <circle cx={hubCoords.chennai.x} cy={hubCoords.chennai.y} r="8" className="fill-[#2563EB] stroke-white stroke-[2.5]" />
              <circle cx={hubCoords.chennai.x} cy={hubCoords.chennai.y} r="3" className="fill-white" />
              <text 
                x={hubCoords.chennai.x + 12} 
                y={hubCoords.chennai.y + 4} 
                className="fill-white font-sans font-extrabold text-[9.5px] select-none text-shadow bg-slate-900/90"
              >
                Chennai HQ
              </text>
            </g>

            {/* Operational Nodes */}
            {OPERATIONAL_HUBS.map((hub) => {
              if (hub.isOrigin) return null;
              const coords = hubCoords[hub.id];
              if (!coords) return null;
              const isSelected = selectedHub === hub.id;

              return (
                <g 
                  key={hub.id} 
                  className="cursor-pointer" 
                  onClick={() => {
                    setSelectedHub(hub.id);
                    // Match route if possible
                    const routeMatch = POPULAR_ROUTES.find(r => r.to.toLowerCase().includes(hub.name.split(" ")[0].toLowerCase()));
                    if (routeMatch) {
                      setActiveRoute(routeMatch.id);
                    }
                  }}
                >
                  <circle 
                    cx={coords.x} 
                    cy={coords.y} 
                    r={isSelected ? "11" : "8"} 
                    className={`stroke-white stroke-[1.5] transition-all duration-300 ${
                      isSelected ? "fill-[#2563EB] text-shadow" : "fill-slate-850 hover:fill-slate-700"
                    }`} 
                  />
                  <circle cx={coords.x} cy={coords.y} r="3" className="fill-white" />
                  <text 
                    x={coords.x + 10} 
                    y={coords.y + 4} 
                    className={`font-sans text-[8.5px] tracking-wide select-none ${
                      isSelected ? "fill-blue-400 font-extrabold" : "fill-slate-400 font-medium"
                    }`}
                  >
                    {hub.name.split(" ")[0]}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Operational metrics badge */}
          <div className="absolute top-4 right-4 bg-slate-900/95 border border-slate-800 px-3 py-2 rounded-sm text-[10px] font-mono text-slate-300 flex flex-col gap-1 shadow-md">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-sm bg-emerald-500"></span> MAA DEPOT ACTIVE</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-sm bg-blue-400"></span> TRANS-GRID CONNECTED</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 text-slate-500">■</span> 2000+ REGISTERED DRIVERS</span>
          </div>
        </div>

        {/* Selected Hub / Info Panel */}
        <div className="lg:col-span-5 space-y-6">
          {selectedHub ? (
            (() => {
              const info = OPERATIONAL_HUBS.find(h => h.id === selectedHub) || OPERATIONAL_HUBS[0];
              const relatedRoutes = POPULAR_ROUTES.filter(r => r.to.toLowerCase().includes(info.name.split(" ")[0].toLowerCase()) || r.from.toLowerCase().includes(info.name.split(" ")[0].toLowerCase()));

              return (
                <div className="space-y-5 animate-fadeIn">
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider font-mono">Hub Status Report</span>
                    <h4 className="text-2xl font-black text-slate-900 mt-1 flex items-center gap-2 font-display">
                      <MapPin className="text-[#2563EB] w-5 h-5" /> {info.name}
                    </h4>
                    <p className="text-slate-550 text-sm mt-1">
                      {info.isOrigin 
                        ? "Angalaeswari Central Dispatch Headquarters & Fleet Allocation Command" 
                        : "Receiving hub serving heavy-duty commercial transits with local drop support."}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-50 rounded-sm border border-slate-150">
                      <p className="text-slate-400 text-xs font-medium">Operations Pool</p>
                      <p className="text-slate-800 text-base font-bold mt-0.5 font-display">Pan-India Network</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-sm border border-slate-150">
                      <p className="text-slate-400 text-xs font-medium">GPS Dispatch</p>
                      <p className="text-slate-800 text-base font-bold mt-0.5 font-display">Hourly Reports</p>
                    </div>
                  </div>

                  {/* Connected dispatch paths from Chennai */}
                  <div className="space-y-3">
                    <p className="text-xs font-extrabold text-slate-800 uppercase tracking-widest font-mono">Active Dispatch Routes to this Node</p>
                    
                    {relatedRoutes.length > 0 ? (
                      relatedRoutes.map((r) => (
                        <div 
                          key={r.id}
                          className="flex justify-between items-center bg-[#2563EB]/5 border border-[#2563EB]/20 p-3 rounded-sm"
                        >
                          <div className="flex items-center gap-2.5">
                            <Navigation className="w-4 h-4 text-[#2563EB] rotate-95" />
                            <div>
                              <p className="text-sm font-bold text-slate-900">{r.from} ➔ {r.to}</p>
                              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 font-mono mt-0.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Active Operations
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="flex items-center gap-1 text-slate-755 text-xs font-mono font-bold leading-none">
                              <Compass className="w-3.5 h-3.5 text-slate-400" /> {r.transitTime}
                            </span>
                            <span className="text-[10px] text-slate-400 mt-1 block">Scheduled ETA SLA</span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="bg-slate-50 border border-slate-100 p-4 rounded-sm text-slate-550 text-sm text-center">
                        This is our Central Chennai dispatch yard where nationwide truck convoys are customized, fuels managed, and legal clearances generated.
                      </div>
                    )}
                  </div>

                  {/* Operational Capabilities Highlight checkboxes */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <p className="text-xs font-extrabold text-slate-800 uppercase tracking-widest font-mono">Standard Depot Procedures</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                      <span className="flex items-center gap-2 text-xs text-slate-655 font-medium">
                        <CheckCircle className="w-4 h-4 text-emerald-500" /> Pre-Movement Chassis Inspection
                      </span>
                      <span className="flex items-center gap-2 text-xs text-slate-655 font-medium">
                        <CheckCircle className="w-4 h-4 text-emerald-500" /> Fuel Clearance Allowance
                      </span>
                      <span className="flex items-center gap-2 text-xs text-slate-655 font-medium">
                        <CheckCircle className="w-4 h-4 text-emerald-500" /> Express Hard-copy returning
                      </span>
                      <span className="flex items-center gap-2 text-xs text-slate-655 font-medium">
                        <CheckCircle className="w-4 h-4 text-emerald-500" /> 24/7 Road Emergency Support
                      </span>
                    </div>
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="flex flex-col items-center justify-center p-8 bg-slate-50 border border-slate-200 border-dashed rounded-sm text-center h-full">
              <MapPin className="text-slate-350 w-12 h-12 mb-3 stroke-[1.5]" />
              <p className="font-bold text-slate-700">No terminal selected</p>
              <p className="text-xs text-slate-400 mt-1 max-w-[280px]">Select any geographic point node on the map to review connectivity, driver allocation pools, and transit logs.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

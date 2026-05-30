import React from "react";

interface VisualProps {
  type: string;
}

export const CardVisual: React.FC<VisualProps> = ({ type }) => {
  switch (type) {
    case "manuscript":
      return (
        <div className="relative w-full h-44 bg-[#0F172A] rounded-lg overflow-hidden border border-[#FAC031]/20 flex flex-col justify-between p-4 group-hover:border-[#FAC031]/50 transition-all shadow-inner">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(250,192,49,0.1)_0%,transparent_70%)]" />
          {/* Sanskrit palm-leaf representation */}
          <div className="flex justify-between items-center text-[10px] font-mono text-[#FAC031]/70 pb-1 border-b border-[#FAC031]/20">
            <span>SUTRA CXXI</span>
            <span>499 CE</span>
          </div>
          <div className="flex-1 flex flex-col justify-center space-y-2 py-2">
            <div className="h-2 w-3/4 bg-[#FAC031]/20 rounded animate-pulse" />
            <div className="text-center italic text-[#FAC031] text-xs py-1 tracking-wider font-serif selection:bg-[#FAC031]/30">
              "चतुरधिकं शतमष्टगुणं..."
            </div>
            <div className="h-2 w-5/6 bg-[#FAC031]/10 rounded" />
          </div>
          <div className="text-[9px] font-mono text-[#FAC031]/40 text-right">
            Verse 10 • Gitikapada
          </div>
        </div>
      );

    case "satellite":
      return (
        <div className="relative w-full h-44 bg-[#0F172A] rounded-lg overflow-hidden border border-[#FAC031]/20 flex items-center justify-center p-4 group-hover:border-[#FAC031]/50 transition-all shadow-inner">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,140,128,0.15)_0%,transparent_60%)]" />
          <svg className="w-24 h-24 text-[#FAC031]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            {/* Satellite Body */}
            <polygon points="50,25 65,35 65,55 50,65 35,55 35,35" strokeWidth="2" stroke="#FAC031" fill="rgba(250,192,49,0.1)" className="animate-spin" style={{ transformOrigin: "50px 45px", animationDuration: "30s" }} />
            {/* Solar Panels */}
            <line x1="20" y1="45" x2="35" y2="45" stroke="#FF8C80" strokeWidth="4" />
            <line x1="65" y1="45" x2="80" y2="45" stroke="#FF8C80" strokeWidth="4" />
            {/* Orbit lines */}
            <ellipse cx="50" cy="45" rx="35" ry="12" stroke="white" strokeDasharray="3,3" strokeOpacity="0.5" />
            {/* Earth beneath */}
            <path d="M10,85 Q50,65 90,85" stroke="#94A3B8" strokeWidth="1" />
            <circle cx="50" cy="85" r="3" fill="#38BDF8" />
          </svg>
          <div className="absolute bottom-2 left-3 text-[9px] font-mono text-slate-400">
            ALTITUDE: 593 KM
          </div>
          <div className="absolute top-2 right-3 flex items-center space-x-1">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
            <span className="text-[8px] font-mono text-slate-400">TELEMETRY</span>
          </div>
        </div>
      );

    case "observatory":
      return (
        <div className="relative w-full h-44 bg-[#0F172A] rounded-lg overflow-hidden border border-[#FAC031]/20 p-4 flex flex-col justify-between group-hover:border-[#FAC031]/50 transition-all shadow-inner">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(250,192,49,0.15)_0%,transparent_60%)]" />
          <div className="text-[9px] font-mono text-slate-400">OBSERVATIONAL GRAPH: KUSUMAPURA</div>
          <div className="relative flex-1 flex items-center justify-center">
            {/* Armillary sphere visual */}
            <div className="w-20 h-20 rounded-full border border-[#FAC031]/40 relative flex items-center justify-center animate-pulse">
              <div className="absolute w-16 h-16 rounded-full border border-dashed border-[#FAC031]/30 rotate-45" />
              <div className="absolute w-12 h-12 rounded-full border border-[#FAC031]/20 -rotate-45" />
              <div className="absolute w-1.5 h-1.5 bg-[#FAC031] rounded-full" />
              <line x1="0" y1="40" x2="80" y2="40" className="absolute" stroke="rgba(255,140,128,0.3)" strokeWidth="1" />
            </div>
            {/* Gnomon (shadow stick) vector */}
            <div className="absolute bottom-1 right-8 h-10 w-0.5 bg-slate-400">
              <div className="absolute bottom-0 right-0 w-8 h-0.5 bg-[#FAC031]/40" />
            </div>
          </div>
          <div className="text-[8px] text-right font-mono text-[#FAC031]/50">COORDS: 25.6° N, 85.1° E</div>
        </div>
      );

    case "eclipse":
      return (
        <div className="relative w-full h-44 bg-[#0F172A] rounded-lg overflow-hidden border border-[#FAC031]/20 p-4 flex flex-col justify-between group-hover:border-[#FAC031]/50 transition-all shadow-inner">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.8),rgba(15,23,42,0.8))]" />
          <div className="text-[9px] font-mono text-slate-400">SHADOW CONE FORMULATION</div>
          <div className="flex-1 flex items-center justify-between px-6 relative">
            {/* Sun */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#FAC031] to-amber-300 blur-xs relative flex items-center justify-center shadow-lg shadow-[#FAC031]/20">
              <div className="text-[8px] font-bold text-slate-950 font-mono">S</div>
            </div>
            {/* Moon obstructing or Earth shadow */}
            <div className="h-0.5 w-16 border-t border-dashed border-[#FAC031]/40 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                <span className="text-[6px] font-mono font-bold text-white">E</span>
              </div>
            </div>
            {/* Obscured lunar orbit */}
            <div className="w-6 h-6 rounded-full bg-slate-950 border border-slate-700 relative overflow-hidden flex items-center justify-center shadow-inner">
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-transparent to-slate-950" />
              {/* shadow overlay */}
              <div className="absolute left-0 top-0 w-4 h-6 bg-[#FAC031]/30 border-r border-[#FAC031]/50" />
              <span className="text-[6px] font-mono text-slate-400 z-10 font-bold">M</span>
            </div>
          </div>
          <div className="text-[8px] font-mono text-slate-400 text-center flex justify-around">
            <span>SUN RAYS</span>
            <span>UMBRA CONE</span>
            <span>REFLECTED MOON</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full h-44 bg-[#0F172A] rounded-lg flex items-center justify-center border border-[#FAC031]/10">
          <span className="text-xs text-[#FAC031]/60 font-mono">CHART LOGIC ACTIVE</span>
        </div>
      );
  }
};

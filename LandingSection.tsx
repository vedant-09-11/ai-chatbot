import React from "react";
import { ActiveSection } from "../types";
import { Globe, Compass, Library, PlayCircle, Star, ArrowRight } from "lucide-react";

interface LandingProps {
  onNavigate: (section: ActiveSection) => void;
  onOpenChat: (initialMsg?: string) => void;
}

export const LandingSection: React.FC<LandingProps> = ({ onNavigate, onOpenChat }) => {
  const customStats = [
    { value: "476 CE", label: "Birth Year", desc: "Ashmaka, Classical India" },
    { value: "23 Years", label: "Age of Treatise", desc: "Authored Aryabhatiya in 499 CE" },
    { value: "3.1416", label: "Value of Pi", desc: "Incredible decimal precision" },
    { value: "121 Verses", label: "Mathematical Poetics", desc: "4 Sanskrit chapters" }
  ];

  const suggestedStarters = [
    {
      title: "Ancient Trigonometry",
      desc: "How did Aryabhata formulate Sine tables?",
      prompt: "How did Aryabhata invent and calculate his sine tables in ancient classical trigonometry?",
      icon: Compass
    },
    {
      title: "Earth's Rotation",
      desc: "Tell me about his moving boat rotation proof.",
      prompt: "Tell me about Aryabhata's boat analogy and how he explained the Earth's rotation on its axis.",
      icon: Globe
    },
    {
      title: "Solar and Lunar Eclipses",
      desc: "How did he calculate shadows and remove myths?",
      prompt: "Explain how Aryabhata mathematically calculated solar and lunar eclipses using shadows, instead of the mythical demon Rahu.",
      icon: Library
    }
  ];

  return (
    <div className="w-full flex flex-col items-center py-6">
      {/* Hero Header Area */}
      <div className="relative w-full max-w-5xl bg-[#111827] rounded-3xl p-6 md:p-12 border border-white/5 shadow-2xl backdrop-blur-md overflow-hidden flex flex-col items-center text-center space-y-6 mt-12 mb-8">
        {/* Constellations Background overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(244,163,0,0.1)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,140,128,0.06)_0%,transparent_60%)]" />
        <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center space-x-1 px-3 py-1 bg-[#0F172A]/95 rounded-full border border-[#FAC031]/30">
          <Star className="w-3 h-3 text-[#FAC031] fill-[#FAC031] animate-spin" style={{ animationDuration: "12s" }} />
          <span className="text-[9px] font-mono uppercase tracking-widest text-[#FAC031] font-bold">Vedic Space Observatory System</span>
        </div>

        {/* Title */}
        <div className="pt-6 space-y-4 max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-none">
            Exploring the Universe of <span className="text-gradient bg-gradient-to-r from-[#FAC031] via-[#F4A300] to-[#FF8C80] bg-clip-text text-transparent">Aryabhata</span>
          </h1>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Discover the revolutionary formulations of India's classical-age polymath who proved Earth's axial rotation, calculated Pi's accuracy, and mapped mathematical physics 1,500 years ago.
          </p>
        </div>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-4 z-10 w-full justify-center">
          <button
            onClick={() => onNavigate("explore")}
            className="flex items-center justify-center space-x-2 bg-[#FAC031] text-[#0F172A] px-6 py-3 rounded-xl font-bold text-sm tracking-wide shadow-lg shadow-[#FAC031]/15 hover:scale-102 transition-all cursor-pointer"
          >
            <span>Explore Science Portal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onOpenChat()}
            className="flex items-center justify-center space-x-2 bg-white/5 text-[#E2E8F0] hover:text-[#FAC031] border border-white/5 hover:border-[#FAC031]/40 px-6 py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer"
          >
            <PlayCircle className="w-4 h-4 text-[#FAC031]" />
            <span>Launch I Robot Assistant</span>
          </button>
        </div>
      </div>

      {/* Numerical Stats Dashboard */}
      <div className="w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-4 px-2 mb-8">
        {customStats.map((stat, i) => (
          <div
            key={i}
            className="bg-[#111827]/60 backdrop-blur-sm border border-white/5 p-5 rounded-2xl flex flex-col justify-between hover:border-[#FAC031]/30 transition-all cursor-default"
          >
            <div>
              <span className="text-gradient bg-gradient-to-b from-white to-slate-400 text-2xl md:text-3xl font-black font-mono tracking-tight block">
                {stat.value}
              </span>
              <span className="text-[#FAC031] text-xs font-semibold tracking-wide block mt-1">
                {stat.label}
              </span>
            </div>
            <p className="text-slate-400 text-[10px] md:text-xs mt-2 leading-snug border-t border-white/5 pt-2">
              {stat.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Suggested Chat Launcher Box */}
      <div className="w-full max-w-5xl px-2 mb-8">
        <h2 className="text-lg md:text-xl font-bold text-white tracking-tight mb-4 flex items-center space-x-2">
          <span className="w-1.5 h-6 bg-[#FAC031] rounded-full" />
          <span>Interactive Core Enquiries</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {suggestedStarters.map((starter, i) => {
            const Icon = starter.icon;
            return (
              <div
                key={i}
                onClick={() => onOpenChat(starter.prompt)}
                className="bg-[#111827]/40 hover:bg-[#111827]/70 border border-white/5 hover:border-[#FAC031]/40 p-5 rounded-2xl cursor-pointer transition-all group flex flex-col justify-between space-y-4"
              >
                <div className="flex justify-between items-start">
                  <div className="p-2.5 rounded-lg bg-[#0F172A] border border-white/5 group-hover:border-[#FAC031]/30 transition-colors">
                    <Icon className="w-5 h-5 text-[#FAC031]" />
                  </div>
                  <span className="text-[10px] tracking-widest text-[#94A3B8] uppercase font-mono group-hover:text-[#FAC031]/60 transition-colors">QUERY CELL</span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-white font-bold text-sm tracking-wide group-hover:text-[#FAC031] transition-colors">
                    {starter.title}
                  </h3>
                  <p className="text-slate-400 text-[11.5px] leading-relaxed">
                    {starter.desc}
                  </p>
                </div>
                <div className="pt-2 text-[10px] text-[#FAC031]/80 font-bold tracking-wide flex items-center space-x-1">
                  <span>Transmit to Robot</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

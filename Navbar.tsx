import React from "react";
import { ActiveSection } from "../types";
import { Cpu, Globe, Compass, Library, MessageSquare } from "lucide-react";

interface NavbarProps {
  currentSection: ActiveSection;
  setCurrentSection: (section: ActiveSection) => void;
  onOpenChat: () => void;
  connectionStatus: "connected" | "connecting" | "offline";
}

export const Navbar: React.FC<NavbarProps> = ({
  currentSection,
  setCurrentSection,
  onOpenChat,
  connectionStatus
}) => {
  const navItems = [
    { id: "landing", label: "Home", icon: Globe },
    { id: "explore", label: "Scientific Discoveries", icon: Compass },
    { id: "about", label: "Historical Timeline", icon: Library },
    { id: "gallery", label: "Visual Gallery", icon: Cpu }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0F172A]/80 backdrop-blur-md border-b border-white/5 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand / Logo */}
        <div 
          onClick={() => setCurrentSection("landing")}
          className="flex items-center space-x-2 cursor-pointer group"
        >
          <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-[#F4A300] to-[#FF8C80] shadow-md shadow-[#F4A300]/20 group-hover:scale-105 transition-all">
            <span className="text-slate-950 font-bold text-sm tracking-wider font-mono">आ</span>
            <div className="absolute inset-0 rounded-lg border border-white/20 animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-bold text-sm leading-tight tracking-wide font-sans group-hover:text-[#FAC031] transition-colors">ARYABHATA</span>
            <span className="text-[10px] text-[#FAC031]/80 font-mono tracking-widest font-bold">I ROBOT SYSTEM</span>
          </div>
        </div>

        {/* Navigation Items - desktop */}
        <div className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentSection(item.id as ActiveSection)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium tracking-wide transition-all ${
                  isActive 
                    ? "bg-[#FAC031]/10 text-[#FAC031] border border-[#FAC031]/20" 
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#FAC031]" : "text-slate-400"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Connection Status & Trigger buttons */}
        <div className="flex items-center space-x-3">
          {/* Connection Status Indicator */}
          <div className="flex items-center space-x-1.5 bg-[#111827] px-2 py-1 rounded-full border border-white/5">
            <span className={`w-1.5 h-1.5 rounded-full ${
              connectionStatus === "connected" 
                ? "bg-emerald-500 animate-pulse" 
                : connectionStatus === "connecting" 
                ? "bg-amber-500 animate-bounce" 
                : "bg-red-500"
            }`} />
            <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 hidden sm:inline">
              I-BOT: {connectionStatus}
            </span>
          </div>

          {/* Quick Chat Switcher */}
          <button
            onClick={onOpenChat}
            className="flex items-center space-x-1 bg-[#FAC031] text-[#0F172A] px-3 py-1.5 rounded-md font-bold text-xs shadow-md shadow-[#FAC031]/20 hover:bg-[#FAC031]/90 hover:scale-105 transition-all"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Chat Guide</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav rail - bottom attached on mobile devices only */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0F172A]/95 backdrop-blur-lg border-t border-white/5 py-2.5 px-4 flex justify-around items-center z-40">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentSection(item.id as ActiveSection)}
              className={`flex flex-col items-center space-y-1 transition-all ${
                isActive ? "text-[#FAC031]" : "text-slate-400"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[9px] tracking-tight">{item.label.split(" ")[0]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

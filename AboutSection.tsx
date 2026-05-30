import React, { useState } from "react";
import { TIMELINE_EVENTS } from "../data";
import { TimelineEvent } from "../types";
import { History, MapPin, Milestone, MessageSquareCode } from "lucide-react";

interface AboutProps {
  onOpenChat: (initialMsg?: string) => void;
}

export const AboutSection: React.FC<AboutProps> = ({ onOpenChat }) => {
  const [hoveredEvent, setHoveredEvent] = useState<TimelineEvent | null>(null);

  return (
    <div className="w-full max-w-5xl mx-auto py-6 mt-10">
      <div className="text-center space-y-2 mb-10">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
          The Historical Timeline of Aryabhata
        </h2>
        <p className="text-slate-400 text-xs md:text-sm max-w-xl mx-auto">
          From birth in Southern India to global scientific integration. Follow the historical milestones of ancient algebra and astronomy.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column (8 cols): Interactive Timeline tree */}
        <div className="lg:col-span-8 space-y-2 px-1 relative">
          {/* Central spine line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-white/5" />

          {TIMELINE_EVENTS.map((event, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredEvent(event)}
                onMouseLeave={() => setHoveredEvent(null)}
                className={`relative flex flex-col md:flex-row items-center md:justify-between py-4 ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* timeline bullet on spine */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#FAC031] border-2 border-[#0F172A] z-10 shadow-md shadow-[#FAC031]/20 active:scale-110 transition-transform" />

                {/* Event Card Content */}
                <div className="w-full md:w-[45%] pl-10 md:pl-0">
                  <div className="bg-[#111827]/40 hover:bg-white/5 border border-white/5 hover:border-[#FAC031]/30 p-5 rounded-2xl transition-all cursor-default shadow-md shadow-black/5">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[#FAC031] font-mono text-xs font-black tracking-widest">{event.year}</span>
                      <span className="text-[10px] text-slate-500 font-mono flex items-center space-x-1">
                        <MapPin className="w-2.5 h-2.5 text-slate-500" />
                        <span>{event.location}</span>
                      </span>
                    </div>
                    <h3 className="text-white text-xs md:text-sm font-bold tracking-wide">{event.title}</h3>
                    <p className="text-slate-400 text-[11.5px] leading-relaxed mt-1.5">{event.description}</p>
                    
                    {/* Ask Robot CTA */}
                    <button
                      onClick={() => onOpenChat(`Tell me details about this historical milestone of Aryabhata: ${event.year} - ${event.title}.`)}
                      className="mt-3 text-[9px] font-bold text-[#FAC031]/80 hover:text-[#FAC031] flex items-center space-x-1 cursor-pointer"
                    >
                      <span>Explore chronicles</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>

                {/* Spacing node on the empty side */}
                <div className="hidden md:block w-[45%]" />
              </div>
            );
          })}
        </div>

        {/* Right column (4 cols): Historical Summary Card */}
        <div className="lg:col-span-4 space-y-5 bg-[#111827]/60 border border-white/5 p-6 rounded-2xl backdrop-blur-md sticky top-24">
          <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
            <History className="w-4 h-4 text-[#FAC031]" />
            <h4 className="text-white text-xs font-bold uppercase tracking-widest font-mono">Gupta Golden Arc</h4>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <span className="h-1 bg-[#FAC031] w-12 block rounded" />
              <h5 className="text-white text-xs font-bold pt-1">Academic Centre Kusumapura</h5>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Kusumapura was an elite university center, adjacent to the great ancient academic university of Nalanda. Aryabhata is historically credited as having run highly advanced observatories at Kusumapura, where scholars studied cosmological calendars and astronomical coordinate systems.
              </p>
            </div>

            <div className="space-y-1">
              <span className="h-1 bg-[#FAC031] w-12 block rounded" />
              <h5 className="text-white text-xs font-bold pt-1">The Arabic Translations</h5>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                During the Abbasid Caliphate in Baghdad (circa 800 CE), Caliphs commissioned translations of classical Indian mathematical texts. Known as "al-Arjabhar" in Arabic texts, these concepts of zero, decimals, sines, and algebraic algorithms were extensively used by mathematician Al-Khwarizmi to formulate global algebra.
              </p>
            </div>
          </div>

          <div className="border-t border-white/5 pt-4 flex flex-col space-y-2">
            <span className="text-[9px] text-slate-500 font-mono text-center">CURRENTLY HIGHLIGHTED EVENT:</span>
            <div className="bg-[#0F172A] p-3 rounded-lg border border-white/5 text-center min-h-[70px] flex items-center justify-center">
              {hoveredEvent ? (
                <div className="space-y-1">
                  <span className="text-[#FAC031] font-mono text-xs font-bold block">{hoveredEvent.year}</span>
                  <p className="text-white text-[10.5px] leading-tight font-medium line-clamp-2">{hoveredEvent.title}</p>
                </div>
              ) : (
                <p className="text-slate-500 text-[10.5px] italic">Hover any event card in the timeline tree to lock coordinates.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

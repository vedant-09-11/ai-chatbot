import React from "react";
import { GALLERY_ITEMS } from "../data";
import { CardVisual } from "./CardVisuals";
import { Eye, ShieldAlert } from "lucide-react";

interface GalleryProps {
  onOpenChat: (initialMsg?: string) => void;
}

export const GallerySection: React.FC<GalleryProps> = ({ onOpenChat }) => {
  return (
    <div className="w-full max-w-5xl mx-auto py-6 mt-10">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
          Visual Artifacts & Space Memorials
        </h2>
        <p className="text-slate-400 text-xs md:text-sm max-w-xl mx-auto">
          Explore historical visualizations of ancient geometry, ancient universities, and the orbital spacecraft carrying Aryabhata's title.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {GALLERY_ITEMS.map((item) => (
          <div
            key={item.id}
            className="group bg-[#111827]/40 border border-white/5 hover:border-[#FAC031]/30 p-5 rounded-2xl transition-all hover:-translate-y-1 flex flex-col justify-between space-y-4 shadow-md shadow-black/5"
          >
            {/* Dynamic CSS/SVG Graphic Canvas */}
            <CardVisual type={item.imageUrl} />

            {/* Info details */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase font-mono bg-[#0F172A] text-[#FAC031] border border-white/5">
                  {item.category}
                </span>
                <span className="text-[9px] text-slate-500 font-mono">ID: {item.id.toUpperCase()}</span>
              </div>
              <h3 className="text-white text-sm md:text-base font-bold tracking-tight group-hover:text-[#FAC031] transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-400 text-[11.5px] leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Inquire of Robot */}
            <div className="border-t border-white/5 pt-3 flex items-center justify-between">
              <span className="text-[10px] text-slate-500 font-mono flex items-center space-x-1">
                <Eye className="w-3.5 h-3.5 text-slate-500" />
                <span>SPECIMEN SECURE</span>
              </span>
              <button
                onClick={() => onOpenChat(`I would like to analyze the historical significance of the: '${item.title}'. Please provide detailed context.`)}
                className="text-[#FAC031] hover:text-[#FAC031]/80 text-[10.5px] font-bold tracking-wide hover:underline cursor-pointer"
              >
                Inspect of Robot →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive scientific disclaimer box */}
      <div className="mt-8 bg-[#FAC031]/5 rounded-2xl border border-[#FAC031]/10 p-5 flex items-start space-x-3 max-w-3xl mx-auto">
        <ShieldAlert className="w-5 h-5 text-[#FAC031] shrink-0 mt-0.5" />
        <div className="space-y-1 text-left">
          <h5 className="text-white text-xs font-bold tracking-wide">Historical Preservation Notice</h5>
          <p className="text-slate-400 text-[10.5px] leading-relaxed">
            Due to the humid climate of India over millennia, the original birch bark and palm-leaf treatises of the 5th century did not survive. All current reproductions are compiled from stellar secondary transcriptions, preserved and recorded by global scholars, and archived securely by science divisions.
          </p>
        </div>
      </div>
    </div>
  );
};

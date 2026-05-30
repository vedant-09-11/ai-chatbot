import React, { useState } from "react";
import { EXPLORE_TOPICS } from "../data";
import { ExploreTopic } from "../types";
import { Binary, Hash, Compass, Globe, Moon, Terminal, Play, CheckCircle } from "lucide-react";

interface ExploreProps {
  onOpenChat: (initialMsg?: string) => void;
}

export const ExploreSection: React.FC<ExploreProps> = ({ onOpenChat }) => {
  const [filter, setFilter] = useState<"all" | "mathematics" | "astronomy">("all");
  const [selectedTopic, setSelectedTopic] = useState<ExploreTopic>(EXPLORE_TOPICS[0]);
  const [terminalOutput, setTerminalOutput] = useState<string>("SYSTEM: Idle. Press 'EXECUTE' to compile.");
  const [isCompiling, setIsCompiling] = useState<boolean>(false);

  const iconsMap: { [key: string]: any } = {
    Binary,
    Hash,
    Compass,
    Globe,
    Moon
  };

  const filteredTopics = EXPLORE_TOPICS.filter(
    (topic) => filter === "all" || topic.category === filter
  );

  const runCodeSimulation = (topic: ExploreTopic) => {
    setIsCompiling(true);
    setTerminalOutput("COMPILING: Resolving Sanskrit slokas...\nLINKING: Injecting astronomical coordinates...\nREADY: Executing simulator loop...");
    
    setTimeout(() => {
      let output = "";
      if (topic.id === "pi") {
        output = `ARYABHAYA SUTRA CODE SIMULATOR (Ganitapada #10)
-----------------------------------------------
Circumference Formula = ((104) * 8) + 62000 = 62832
Diameter Reference = 20000
Pi (Calculated Value) = 62832 / 20000 = 3.1416
Sanskrit descriptor: "āsanna" (Approaching / Irrational)
STATUS: Unbelievable decimal accuracy achieved 1,500 years early.`;
      } else if (topic.id === "place-value") {
        output = `VENC MULTIPLIER CORE LOGIC ACTIVE
--------------------------------------
Base-10 Position Array: 
10^0 = 1       (Eka)
10^1 = 10      (Dasha)
10^2 = 100     (Sata)
10^3 = 1000    (Sahasra)
10^5 = 100000  (Laksha)
Placeholder Void Status: [kha] active.
Decimal Place system aligned with cosmological scales.`;
      } else if (topic.id === "trigonometry") {
        output = `TRIGONOMETRIC SINE ALGORITHM (Ardhajya)
------------------------------------------
Arc Constant: 3° 45' (225 minutes of arc)
Calculating Sine Differences for values...
Jya(3.75°) = 0.0654
Kojya(90°) = 1.0000
Sine chords mapped successfully for marine and celestial astronomy.`;
      } else if (topic.id === "earth-spin") {
        output = `AXIAL VELOCITY & DIURNAL MOTION RADAR
----------------------------------------
Rotating Sphere Simulation: Spin E -> W
Observer Starfield Effect: Appears moving W
Timeless Analogy: "Just as an observer in a boat..."
Day Length Formulation: 23 hrs 56 min 4.1 sec
Precision Offset from Modern: ~0.08 seconds variation.`;
      } else if (topic.id === "eclipses") {
        output = `CONICAL UMBRA MATHEMATICS LOADED
--------------------------------------
Shadow obstruction vectors compiled.
Celestial demon state (Rahu/Ketu): NULL
Calculation: Earth diam * (Moon dist / Sun dim)
Lunar Eclipse Prediction: lunar coordinates cross Earth projection shadow.
Solar Eclipse Status: moon blocks solar light array.`;
      } else {
        output = "Simulation execution finished with zero warnings.";
      }
      setTerminalOutput(output);
      setIsCompiling(false);
    }, 900);
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-6 mt-10">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
          Sanskrit Mathematical & Astronomical Formulas
        </h2>
        <p className="text-slate-400 text-xs md:text-sm max-w-xl mx-auto">
          Through 121 verses, Aryabhata combined algebra, geometry, and cosmic velocity. Filter chapters below and execute formulas.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center space-x-2 mb-6">
        {(["all", "mathematics", "astronomy"] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setFilter(cat);
              // select first item in that filter
              const fits = EXPLORE_TOPICS.filter((t) => cat === "all" || t.category === cat);
              if (fits.length) setSelectedTopic(fits[0]);
            }}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all border ${
              filter === cat
                ? "bg-[#FAC031] text-[#0F172A] border-[#FAC031]/30 shadow-md shadow-[#FAC031]/10"
                : "bg-white/5 text-slate-400 border-white/5 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Dual Grid Pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Topic list (5 cols) */}
        <div className="lg:col-span-5 space-y-3 max-h-[460px] overflow-y-auto pr-1">
          {filteredTopics.map((topic) => {
            const Icon = iconsMap[topic.iconName] || Binary;
            const isSelected = selectedTopic.id === topic.id;
            return (
              <div
                key={topic.id}
                onClick={() => {
                  setSelectedTopic(topic);
                  setTerminalOutput("SYSTEM: Idle. Press 'EXECUTE' to compile.");
                }}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start space-x-3 text-left ${
                  isSelected
                    ? "bg-[#1E293B]/80 border-[#FAC031]/40 shadow-md shadow-[#FAC031]/5"
                    : "bg-[#111827]/40 border-white/5 hover:bg-white/5 hover:border-white/10"
                }`}
              >
                <div className={`p-2 rounded-lg ${isSelected ? "bg-[#FAC031]/10 text-[#FAC031]" : "bg-white/5 text-slate-400"}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-[#FAC031] font-bold block">
                    {topic.category}
                  </span>
                  <h4 className="text-white text-xs font-bold leading-tight group-hover:text-[#FAC031]">
                    {topic.title}
                  </h4>
                  <p className="text-slate-400 text-[11px] line-clamp-1">
                    {topic.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Execution Console & Detailed Panel (7 cols) */}
        <div className="lg:col-span-7 bg-[#111827]/60 border border-white/5 rounded-2xl p-5 md:p-6 backdrop-blur-md flex flex-col space-y-4">
          <div className="border-b border-white/5 pb-3 flex justify-between items-center">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono text-[#FAC031] uppercase tracking-widest block font-bold">Active Compilation Cell</span>
              <h3 className="text-white font-black text-sm md:text-base tracking-wide">{selectedTopic.title}</h3>
            </div>
            {/* Ask bot about this prompt */}
            <button
              onClick={() => onOpenChat(`Help me understand '${selectedTopic.title}' from Aryabhata's works. What are the specific verses about it?`)}
              className="text-[10px] bg-white/5 hover:bg-white/10 hover:text-[#FAC031] border border-white/5 px-2.5 py-1 rounded-md text-slate-300 font-medium transition-colors"
            >
              Ask I Robot
            </button>
          </div>

          <p className="text-slate-300 text-[12px] md:text-xs leading-relaxed">
            {selectedTopic.description}
          </p>

          {/* Interactive Code / Formula */}
          {selectedTopic.codeSnippet && (
            <div className="rounded-lg overflow-hidden border border-white/5 bg-[#0F172A] font-mono text-xs text-slate-300">
              <div className="bg-[#111827] px-3 py-1.5 flex justify-between items-center border-b border-white/5">
                <span className="text-[10px] text-slate-400 font-sans font-bold flex items-center space-x-1">
                  <Terminal className="w-3 h-3 text-[#FAC031]" />
                  <span>aryabhatiya_algorithm.ts</span>
                </span>
                <span className="text-[9px] text-slate-500">TYPESCRIPT</span>
              </div>
              <pre className="p-3 overflow-x-auto text-[10.5px] leading-relaxed select-all text-emerald-400">
                {selectedTopic.codeSnippet}
              </pre>
            </div>
          )}

          {/* Terminal / Live Output simulation */}
          <div className="bg-[#0F172A]/90 p-3.5 rounded-lg border border-white/5 flex flex-col space-y-2">
            <div className="flex justify-between items-center text-[9px] font-mono text-slate-500">
              <span>OUTPUT STREAM</span>
              {isCompiling ? (
                <span className="text-[#FAC031] animate-pulse">EXECUTING CALIBRATION...</span>
              ) : (
                <span className="text-emerald-500 flex items-center space-x-0.5">
                  <CheckCircle className="w-2.5 h-2.5" />
                  <span>ONLINE</span>
                </span>
              )}
            </div>
            <pre className="font-mono text-[10px] leading-relaxed text-slate-300 whitespace-pre-wrap select-none min-h-[90px]">
              {terminalOutput}
            </pre>
            <div className="flex justify-end pt-1">
              <button
                onClick={() => runCodeSimulation(selectedTopic)}
                disabled={isCompiling}
                className="flex items-center space-x-1 bg-[#FAC031] hover:bg-[#F4A300] disabled:bg-[#111827] disabled:text-slate-500 text-[#0F172A] px-3 py-1 rounded text-[10.5px] font-bold tracking-wider uppercase transition-colors cursor-pointer"
              >
                <Play className="w-3 h-3 fill-slate-950 stroke-none" />
                <span>Execute Formula</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

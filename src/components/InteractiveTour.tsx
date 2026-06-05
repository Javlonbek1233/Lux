import React, { useState } from "react";
import { Cpu, RotateCw, Sparkles, Coffee, ExternalLink, RefreshCw, Layers } from "lucide-react";
import { ARCHITECTURE_HIGHLIGHTS, ArchitectureHighlight } from "../types";

const cafeImage = "/src/assets/images/futuristic_cafe_1780653645951.png";

export default function InteractiveTour() {
  const [activeHighlight, setActiveHighlight] = useState<ArchitectureHighlight>(ARCHITECTURE_HIGHLIGHTS[0]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Cpu":
        return <Cpu className="w-4 h-4 text-cyan-400" />;
      case "RotateCw":
        return <RotateCw className="w-4 h-4 text-pink-400" />;
      case "Sparkles":
        return <Sparkles className="w-4 h-4 text-amber-400" />;
      case "Coffee":
        return <Coffee className="w-4 h-4 text-emerald-400" />;
      default:
        return <Layers className="w-4 h-4 text-white" />;
    }
  };

  const forceReflow = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  return (
    <div className="space-y-6" id="interactive_tour">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: The Interactive Hotspot Canvas */}
        <div className="xl:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-display text-white font-medium flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                Holographic Architecture Explorer
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Interact with blinking nodes to analyze the structural materials and coffee engines.
              </p>
            </div>
            
            <button 
              onClick={forceReflow}
              disabled={isRefreshing}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 bg-white/[0.02] text-xs font-mono text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
              Calibrate Telemetry
            </button>
          </div>

          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] bg-slate-950">
            {/* The Cinematic Generated Background Image */}
            <img 
              src={cafeImage} 
              alt="Futuristic Luxury Cafe Interior Architecture" 
              className={`w-full h-full object-cover select-none transition-filter duration-700 ${isRefreshing ? "blur-md scale-105" : "blur-0 scale-100"}`}
              referrerPolicy="no-referrer"
            />
            
            {/* Ambient vignette and overlay matrix for sci-fi atmosphere */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_30%,rgba(15,23,42,0.6)_100%)] pointer-events-none" />

            {/* Render interactive Hotspot components on the image layout */}
            {!isRefreshing && ARCHITECTURE_HIGHLIGHTS.map((hl) => {
              const isActive = activeHighlight.id === hl.id;
              return (
                <button
                  key={hl.id}
                  onClick={() => setActiveHighlight(hl)}
                  style={{ left: `${hl.coordinate.x}%`, top: `${hl.coordinate.y}%` }}
                  className="absolute group -translate-x-1/2 -translate-y-1/2 focus:outline-none z-20 cursor-pointer"
                >
                  {/* Blinking ring */}
                  <span className={`absolute inline-flex rounded-full h-8 w-8 -left-3.5 -top-3.5 animate-ping opacity-60 transition-colors duration-500 ${
                    isActive 
                      ? "bg-pink-500/50" 
                      : "bg-cyan-500/20 group-hover:bg-cyan-500/40"
                  }`} />
                  
                  {/* Core bullet */}
                  <span className={`relative flex items-center justify-center rounded-full h-7 w-7 border shadow-lg transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-tr from-pink-500 to-indigo-600 border-white text-white scale-110"
                      : "bg-slate-900/90 border-cyan-400 text-cyan-400 group-hover:scale-105 group-hover:border-white group-hover:text-white"
                  }`}>
                    {getIcon(hl.icon)}
                  </span>

                  {/* Tiny relative float label */}
                  <span className="absolute left-1/2 -translate-x-1/2 top-9 px-2 py-1 rounded bg-black/80 backdrop-blur-md text-[10px] font-mono text-slate-300 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 border border-white/5 shadow-md">
                    {hl.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Col: Active Spotlight Telemetry Box */}
        <div className="flex flex-col justify-between space-y-4">
          <div className="glass-blur-card rounded-2xl p-6 border border-white/5 space-y-6 flex-grow flex flex-col justify-between bg-gradient-to-b from-slate-900/40 to-slate-950/60">
            <div className="space-y-4">
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest bg-cyan-950/30 px-2.5 py-1 rounded-full border border-cyan-500/25 inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Highlight Focus: {activeHighlight.id.replace(/_/g, " ").toUpperCase()}
              </span>

              <div className="space-y-2">
                <h4 className="font-display font-medium text-white text-2xl tracking-tight leading-tight">
                  {activeHighlight.title}
                </h4>
                <p className="font-display text-sm text-slate-400 italic">
                  {activeHighlight.subtitle}
                </p>
              </div>

              <div className="w-12 h-[2px] bg-cyan-400/50" />

              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                {activeHighlight.description}
              </p>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 text-xs font-mono space-y-2.5">
              <div className="text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-white/5 pb-1.5">
                Material Telemetry & Specs
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Coordinate Vector:</span>
                <span className="text-slate-300">[{activeHighlight.coordinate.x}X, {activeHighlight.coordinate.y}Y]</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Atomic Composition:</span>
                <span className="text-slate-300">Borosilicate Quartz / Nano-Alloy</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Holographic Core:</span>
                <span className="text-slate-300">Helium-Neon Gas laser</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Sonic Suppression:</span>
                <span className="text-emerald-400">-45dB Resonance Seal</span>
              </div>
            </div>
          </div>
          
          <div className="glass-blur-card rounded-2xl p-4 border border-white/5 bg-slate-900/10 flex items-center justify-between gap-4">
            <div className="text-xs">
              <p className="text-white font-medium">Want to see other areas?</p>
              <p className="text-slate-400">Click on any blinking beacon over the luxury lounge visual.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

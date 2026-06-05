import React, { useEffect, useState } from "react";
import { Coffee, ShieldCheck, Thermometer, Database, HelpCircle, Activity } from "lucide-react";
import { CustomizedDrink } from "../types";

interface MolecularPrinterProps {
  drink: CustomizedDrink | null;
  onClose: () => void;
}

export default function MolecularPrinter({ drink, onClose }: MolecularPrinterProps) {
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!drink) return;

    setProgress(0);
    setActiveStep(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const nextProgress = prev + 1;
        
        // Map 100 progress steps to indices of beverage recipe instructions
        const totalSteps = drink.instructions.length;
        const stepIndex = Math.min(
          Math.floor((nextProgress / 100) * totalSteps),
          totalSteps - 1
        );
        setActiveStep(stepIndex);
        
        return nextProgress;
      });
    }, 60); // Roughly 6 seconds print time

    return () => clearInterval(interval);
  }, [drink]);

  if (!drink) {
    return (
      <div className="glass-blur-card rounded-2xl p-8 border border-white/5 text-center py-16 space-y-4">
        <Coffee className="w-12 h-12 text-slate-600 mx-auto animate-pulse" />
        <h4 className="font-display text-white font-medium text-lg">No Active Molecular Job</h4>
        <p className="text-slate-400 text-sm max-w-sm mx-auto">
          Visit the Lounge Presets or consult our Neural Barista AETHER to configure your molecular blueprint first.
        </p>
      </div>
    );
  }

  const hexGlow = drink.glowColor || "#00f2fe";

  return (
    <div className="glass-blur-card rounded-2xl p-6 border border-white/5 bg-slate-900/10 space-y-6" id="molecular_printer">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div>
          <span className="text-[10px] font-mono text-pink-400 uppercase tracking-widest block mb-1">
            Molecular Printer Room / Slot 01
          </span>
          <h3 className="text-xl font-display text-white font-medium flex items-center gap-2">
            <Activity className="w-5 h-5 text-pink-400" />
            Active Liquid Synthesis
          </h3>
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-400 font-mono">Job Status: </span>
          <span className={`text-xs font-mono font-bold uppercase ${progress === 100 ? "text-emerald-400" : "text-pink-400 animate-pulse"}`}>
            {progress === 100 ? "COMPLETED" : `PRINTING ${progress}%`}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-4">
        
        {/* Left Col: Interactive glowing cup simulation */}
        <div className="flex flex-col items-center justify-center p-6 bg-slate-950/40 rounded-2xl border border-white/5 relative overflow-hidden min-h-[320px]">
          {/* Vertical light-beams representing molecular printer lasers */}
          {progress < 100 && (
            <div className="absolute inset-x-0 top-0 h-[2px] opacity-80 blur-[1px] animate-bounce"
              style={{ 
                backgroundColor: hexGlow,
                boxShadow: `0 0 15px ${hexGlow}, 0 0 30px ${hexGlow}` 
              }} 
            />
          )}

          {/* Glowing Molecular Chalice */}
          <div className="relative w-28 h-40 border-l-2 border-r-2 border-b-2 border-white/20 rounded-b-3xl flex flex-col justify-end p-1 overflow-hidden shadow-[inset_0_-10px_20px_rgba(255,255,255,0.03)]">
            
            {/* Liquid material rising based on progress */}
            <div 
              className="w-full rounded-b-2xl relative transition-all duration-300 ease-out"
              style={{
                height: `${progress}%`,
                background: `linear-gradient(to top, ${hexGlow}dd, ${hexGlow}aa)`,
                boxShadow: `0 0 30px ${hexGlow}66, inset 0 0 20px rgba(255,255,255,0.4)`
              }}
            >
              {/* Steaming foam wave ripple on top of liquid */}
              {progress > 0 && progress < 100 && (
                <div 
                  className="absolute -top-1.5 inset-x-0 h-3 rounded-full opacity-90 animate-pulse"
                  style={{ backgroundColor: "#ffffff" }}
                />
              )}

              {/* Floating vapor particle sparks */}
              {progress > 0 && progress < 100 && (
                <div className="absolute inset-0 overflow-hidden">
                  <span className="absolute w-1 h-1 bg-white rounded-full bottom-4 left-6 animate-ping opacity-60" />
                  <span className="absolute w-1.5 h-1.5 bg-white rounded-full bottom-10 right-8 animate-ping opacity-70" />
                  <span className="absolute w-1 h-1 bg-white rounded-full bottom-16 left-12 animate-ping opacity-50" />
                </div>
              )}
            </div>

            {/* Inactive template lines inside cup */}
            <div className="absolute inset-y-0 inset-x-4 border-l border-white/[0.03] border-dashed pointer-events-none" />
            <div className="absolute inset-y-0 right-4 border-r border-white/[0.03] border-dashed pointer-events-none" />
          </div>

          {/* Digital printer base stand */}
          <div className="w-40 h-3 bg-slate-900 border border-white/10 rounded-full mt-3 shadow-md relative">
            <div className="absolute inset-x-8 top-1 h-[2px] rounded bg-pink-500/50" />
          </div>

          <p className="text-[10px] font-mono text-slate-500 mt-4 uppercase tracking-widest text-center">
            {progress < 100 ? "Magnetic Tractor Grid Anchored" : "Synthesizer offline. Extraction ready"}
          </p>
        </div>

        {/* Right Col: Terminal logs of beverage synthesis and beverage summary */}
        <div className="space-y-4">
          <div className="space-y-1.5">
            <span className="text-xs font-mono text-slate-500 block uppercase">Synthesizing Formulation</span>
            <h4 className="text-2xl font-display font-medium text-white decoration-pink-400 leading-tight">
              {drink.name}
            </h4>
            <p className="text-xs text-slate-400 font-mono uppercase">
              Style: {drink.type}
            </p>
          </div>

          {/* Immersive step-by-step custom logs */}
          <div className="bg-slate-950 p-4 rounded-xl border border-white/5 space-y-3 font-mono text-xs">
            <div className="text-[10px] uppercase text-pink-400 font-bold tracking-wider border-b border-white/5 pb-1.5 flex justify-between items-center">
              <span>Holographic Console</span>
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-ping" />
            </div>

            <div className="space-y-2">
              {drink.instructions.map((step, idx) => {
                const isStepCleared = idx < activeStep;
                const isStepActive = idx === activeStep && progress < 100;
                const isStepFuture = idx > activeStep && progress < 100;

                return (
                  <div key={idx} className="flex gap-2 items-start text-[11px]">
                    <span className="font-bold select-none text-slate-600">0{idx + 1}.</span>
                    <span className={
                      isStepCleared ? "text-emerald-400 line-through opacity-70" :
                      isStepActive ? "text-pink-300 font-bold animate-pulse" : "text-slate-500"
                    }>
                      {step}
                    </span>
                    {isStepCleared && <span className="text-[9px] text-emerald-500 font-bold ml-auto">[OK]</span>}
                    {isStepActive && <span className="text-[9px] text-pink-400 font-bold ml-auto uppercase animate-pulse">[LOAD]</span>}
                  </div>
                );
              })}
            </div>

            {progress === 100 && (
              <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] leading-relaxed flex items-center gap-2 mt-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Synthesis complete. Biologically safe of caffeine toxic loops. Serve immediate.</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/5 flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-pink-400" />
              <div>
                <p className="text-[10px] text-slate-500 font-mono">Temp Calibration</p>
                <p className="text-white font-mono">{drink.kelvinTemp} K</p>
              </div>
            </div>
            
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/5 flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              <div>
                <p className="text-[10px] text-slate-500 font-mono">Quantum Spin</p>
                <p className="text-white font-mono">{drink.quantumSpin}</p>
              </div>
            </div>
          </div>

          {progress === 100 ? (
            <button
              onClick={onClose}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 active:scale-[0.99] font-display font-medium text-xs text-black rounded-xl transition duration-300 uppercase tracking-widest shadow-[0_0_15px_rgba(16,185,129,0.3)] block"
            >
              Take Drink & Clear Chamber
            </button>
          ) : (
            <div className="text-center py-2 text-xs text-slate-500 font-mono italic animate-pulse">
              Please preserve safety barrier while molecular formulation crystallizes in glass container...
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

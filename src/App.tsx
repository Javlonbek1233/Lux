import React, { useState } from "react";
import { 
  Coffee, 
  Cpu, 
  Compass, 
  Layers, 
  Sparkles, 
  Thermometer, 
  Database, 
  Wind, 
  Eye, 
  CheckCircle2, 
  Hourglass,
  ArrowRight
} from "lucide-react";
import { PRESET_BEVERAGES, PresetBeverage, CustomizedDrink } from "./types";
import BaristaAether from "./components/BaristaAether";
import InteractiveTour from "./components/InteractiveTour";
import MolecularPrinter from "./components/MolecularPrinter";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("lounge");
  const [selectedPreset, setSelectedPreset] = useState<PresetBeverage>(PRESET_BEVERAGES[0]);
  const [printingDrink, setPrintingDrink] = useState<CustomizedDrink | null>(null);
  const [systemClock, setSystemClock] = useState<string>("STARDATE 4291.4 // 21:04:44");

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Calculate a highly styled Stardate based on local time
      const year = 4291;
      const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      const msDiff = now.getTime() - startOfToday;
      const dayFraction = Math.floor((msDiff / (1000 * 60 * 60 * 24)) * 10);
      const dayOfYear = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 1).getTime()) / (1000 * 60 * 60 * 24));
      
      const stardate = `${year}.${dayOfYear}${dayFraction}`;
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      
      setSystemClock(`STARDATE ${stardate} // ${hours}:${minutes}:${seconds}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // When user clicks synthesize, direct them to synthesis tab and queue the drink
  const handleStartSynthesis = (drink: CustomizedDrink) => {
    setPrintingDrink(drink);
    setActiveTab("printer");
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 font-sans selection:bg-[#ff00f2]/50 selection:text-white pb-16 relative overflow-hidden">
      
      {/* Immersive radial atmospheric overlays from the spec */}
      <div className="atmosphere-overlay" />
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#00f2ff]/30 to-[#ff00f2]/30 z-10" />
      
      {/* Main Luxury Container Header */}
      <header className="border-b border-white/10 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex flex-col md:flex-row items-center justify-between gap-4 py-4 md:py-0">
          
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#00f2ff]/10 flex items-center justify-center border border-[#00f2ff]/20 shadow-[0_0_15px_rgba(0,242,255,0.2)]">
              <Coffee className="w-4 h-4 text-[#00f2ff] rotate-12" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-xl text-[#00f2ff] tracking-[3px] uppercase neon-glow-cyan">
                AETHER // 01
              </h1>
              <p className="text-[9px] text-slate-400 font-mono tracking-wider">HIGH-PRECISION MOLECULAR BREWING</p>
            </div>
          </div>

          {/* Navigation Control Center Tabs */}
          <nav className="flex items-center gap-1.5 bg-white/[0.02] p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setActiveTab("lounge")}
              className={`px-4 py-2 rounded-lg font-mono text-[11px] uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTab === "lounge"
                  ? "bg-white/5 text-[#00f2ff] border border-white/10 font-medium shadow-[0_0_15px_rgba(0,242,255,0.1)]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-[#00f2ff]" />
              Aether Lounge
            </button>

            <button
              onClick={() => setActiveTab("barista")}
              className={`px-4 py-2 rounded-lg font-mono text-[11px] uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTab === "barista"
                  ? "bg-white/5 text-[#ff00f2] border border-white/10 font-medium shadow-[0_0_15px_rgba(255,0,242,0.1)]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Cpu className="w-3.5 h-3.5 text-[#ff00f2] animate-pulse" />
              AI Barista Bar
            </button>

            <button
              onClick={() => setActiveTab("printer")}
              className={`px-4 py-2 rounded-lg font-mono text-[11px] uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer relative ${
                activeTab === "printer"
                  ? "bg-white/5 text-amber-400 border border-white/10 font-medium shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              Synthesis Chamber
              {printingDrink && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#ff00f2] border border-[#050505] animate-ping" />
              )}
            </button>
          </nav>

          {/* System Clock element from style guidelines */}
          <div className="hidden lg:block font-mono text-xs text-[#ff00f2] tracking-wider neon-glow-magenta bg-white/[0.01] px-3 py-1.5 rounded-md border border-white/5">
            {systemClock}
          </div>

        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 pt-8 space-y-12 relative z-10">
        
        {/* TAB 1: AETHER LOUNGE */}
        {activeTab === "lounge" && (
          <div className="space-y-12 animate-fade-in">

            {/* Immersive Branding & Status Panel Header Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4">
              
              {/* Columns 1 & 2: Branding */}
              <div className="lg:col-span-2 flex flex-col justify-center space-y-3">
                <div className="branding space-y-2">
                  <h2 className="font-display text-5xl md:text-7xl font-extralight tracking-tighter leading-[0.95] text-white">
                    NEON<br/>
                    <span className="font-extrabold text-[#ff00f2] neon-glow-magenta uppercase tracking-normal">
                      CORTEX
                    </span>
                  </h2>
                  <p className="text-slate-400 text-sm md:text-base max-w-lg pt-2 font-sans leading-relaxed">
                    High-precision molecular brewing in a cinematic urban sanctuary. Experience premium molecular flavor vectors crafted through high-density acoustic alignment.
                  </p>
                </div>
              </div>

              {/* Column 3: Immersive Telemetry & Reservation Cards from the Design Spec */}
              <div className="space-y-4 flex flex-col justify-center">
                <div className="immersive-status-card border-l-2 border-[#00f2ff]">
                  <div className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-3 font-bold border-b border-white/5 pb-1 flex justify-between items-center">
                    <span>BREW STATION ALPHA</span>
                    <span className="text-[#00f2ff] font-bold">● ONLINE</span>
                  </div>
                  <div className="space-y-2 font-mono text-xs">
                    <div className="flex justify-between items-center text-slate-400">
                      <span>PRESSURE</span>
                      <span className="text-[#00f2ff] font-semibold">9.42 BAR</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-400">
                      <span>TEMPERATURE</span>
                      <span className="text-[#00f2ff] font-semibold">92.5°C</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-400">
                      <span>IONIZATION</span>
                      <span className="text-emerald-400 font-semibold">STABLE</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-400">
                      <span>YIELD</span>
                      <span className="text-[#00f2ff] font-semibold">100%</span>
                    </div>
                  </div>
                </div>

                <div className="immersive-status-card-pink border-l-2 border-[#ff00f2]">
                  <div className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-3 font-bold border-b border-white/5 pb-1 flex justify-between items-center">
                    <span>RESERVATIONS</span>
                    <span className="text-[#ff00f2] font-bold">● REALTIME</span>
                  </div>
                  <div className="space-y-2 font-mono text-xs">
                    <div className="flex justify-between items-center text-slate-400">
                      <span>POD 01</span>
                      <span className="text-[#ff00f2] font-semibold">OCCUPIED</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-400">
                      <span>POD 02</span>
                      <span className="text-emerald-400 font-semibold">AVAILABLE</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-400">
                      <span>LOUNGE 04</span>
                      <span className="text-emerald-400 font-semibold">AVAILABLE</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
            
            {/* Visual Tour hotspots panel */}
            <InteractiveTour />

            {/* Presets and menu customization section */}
            <div className="space-y-6">
              <div className="border-b border-white/5 pb-4">
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block mb-1">
                  Gastronomic presets
                </span>
                <h3 className="text-2xl font-display text-white font-medium flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                  Preserved Molecular Brew Card
                </h3>
                <p className="text-sm text-slate-400">
                  Select a stellar signature formulation below to review its chemical structure and print vectors.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Preset List (5 cols) */}
                <div className="lg:col-span-5 space-y-3">
                  {PRESET_BEVERAGES.map((beverage) => {
                    const isSelected = selectedPreset.name === beverage.name;
                    return (
                      <button
                        key={beverage.name}
                        onClick={() => setSelectedPreset(beverage)}
                        className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                          isSelected
                            ? "bg-slate-900 border-cyan-400/30 shadow-[0_4px_20px_rgba(34,211,238,0.07)]"
                            : "bg-slate-900/30 border-white/5 hover:border-white/10 hover:bg-slate-900/50"
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-display font-medium text-white">{beverage.name}</h4>
                            <span 
                              className="w-1.5 h-1.5 rounded-full" 
                              style={{ backgroundColor: beverage.glowColor }}
                            />
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{beverage.type}</p>
                        </div>
                        <div className="flex items-center gap-1 text-xs font-mono text-slate-500 group-hover:text-cyan-400 transition-all">
                          <span>Inspect</span>
                          <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-all" />
                        </div>
                      </button>
                    );
                  })}

                  <div className="p-4 rounded-xl border border-dashed border-white/10 bg-slate-950/40 text-center space-y-3 pt-6">
                    <p className="text-xs text-slate-400 max-w-xs mx-auto">
                      Want something formulated 100% uniquely to your active brain biometrics?
                    </p>
                    <button
                      onClick={() => setActiveTab("barista")}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pink-500/10 text-pink-300 text-xs font-mono border border-pink-500/20 hover:bg-pink-500/20 transition-all cursor-pointer"
                    >
                      <Cpu className="w-3.5 h-3.5 text-pink-400" />
                      Consult AETHER Barista
                    </button>
                  </div>
                </div>

                {/* Preset Interactive Detail Showcase (7 cols) */}
                <div className="lg:col-span-7">
                  <div className="glass-blur-card rounded-2xl p-6 border border-white/5 space-y-6 bg-gradient-to-br from-slate-900/30 to-slate-950/40 h-full flex flex-col justify-between">
                    
                    <div className="space-y-4">
                      {/* Title with glow icon representing color */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-widest">
                            Chemical formulation catalog
                          </span>
                          <h4 className="font-display text-2xl font-bold text-white tracking-tight">
                            {selectedPreset.name}
                          </h4>
                          <span className="text-xs font-mono text-cyan-400 uppercase">
                            {selectedPreset.type}
                          </span>
                        </div>
                        <div 
                          className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shadow-lg"
                          style={{ 
                            boxShadow: `0 0 15px ${selectedPreset.glowColor}55`,
                            backgroundColor: `${selectedPreset.glowColor}15`,
                            borderColor: `${selectedPreset.glowColor}44`
                          }}
                        >
                          <Coffee className="w-5 h-5" style={{ color: selectedPreset.glowColor }} />
                        </div>
                      </div>

                      <p className="text-sm text-slate-300 leading-relaxed font-sans">
                        {selectedPreset.description}
                      </p>

                      <div className="w-full h-[1px] bg-white/5" />

                      {/* Chemical metrics */}
                      <div className="grid grid-cols-3 gap-4 text-xs font-mono">
                        <div className="bg-slate-950/50 p-3 rounded-xl border border-white/5 text-center">
                          <span className="text-[10px] text-slate-500 uppercase block tracking-wider mb-1">Temperature</span>
                          <span className="text-white font-bold flex items-center justify-center gap-1">
                            <Thermometer className="w-3.5 h-3.5 text-pink-400" />
                            {selectedPreset.kelvinTemp} K
                          </span>
                        </div>
                        
                        <div className="bg-slate-950/50 p-3 rounded-xl border border-white/5 text-center">
                          <span className="text-[10px] text-slate-500 uppercase block tracking-wider mb-1">Quantum Spin</span>
                          <span className="text-white font-bold flex items-center justify-center gap-1">
                            <Database className="w-3.5 h-3.5 text-cyan-400" />
                            {selectedPreset.quantumSpin}
                          </span>
                        </div>

                        <div className="bg-slate-950/50 p-3 rounded-xl border border-white/5 text-center">
                          <span className="text-[10px] text-slate-500 uppercase block tracking-wider mb-1">Stimulant</span>
                          <span className="text-pink-300 font-bold truncate block">
                            {selectedPreset.stimulantLevel.split(" ")[0]}
                          </span>
                        </div>
                      </div>

                      {/* Taste nodes */}
                      <div className="space-y-2">
                        <h5 className="text-[10px] uppercase font-mono text-slate-500 tracking-widest block font-bold">
                          Sensory Taste Matrix
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {selectedPreset.notes.map((note) => (
                            <span 
                              key={note}
                              className="px-2.5 py-1 text-xs font-sans rounded bg-white/[0.02] border border-white/5 text-slate-300"
                            >
                              ✦ {note}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Barista personal remark */}
                      <div className="bg-slate-950/60 p-3.5 rounded-xl border border-white/5 text-xs text-slate-400 leading-relaxed italic">
                        &ldquo;{selectedPreset.baristaNote}&rdquo;
                      </div>
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={() => handleStartSynthesis(selectedPreset)}
                        className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-[1.01] hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] active:scale-[0.99] rounded-xl font-display font-medium text-xs text-black uppercase tracking-widest text-center transition duration-300 cursor-pointer"
                      >
                        Transmit Blueprints to Sythesizer Chamber
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* TAB 2: AI BARISTA BAR */}
        {activeTab === "barista" && (
          <div className="animate-fade-in space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-mono text-pink-400 uppercase tracking-widest bg-pink-950/20 border border-pink-500/20 px-3 py-1 rounded-full inline-block animate-pulse">
                ✦ BIOMETRIC MOLECULAR FORMULATOR INTERFACE ✦
              </span>
              <h2 className="font-display font-medium text-3xl md:text-4xl text-white tracking-tight">
                Consult Neural Barista AETHER
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed font-sans">
                AETHER runs our server-side cognitive pipeline using Google Gemini models. 
                Enter your live nervous telemetry readings, mood patterns, and tailored taste vectors to produce brand-new culinary molecular formulas instantly.
              </p>
            </div>

            <BaristaAether 
              onDrinkGenerated={handleStartSynthesis}
              onRequestSynthesis={handleStartSynthesis}
              onSelectTab={setActiveTab}
            />
          </div>
        )}

        {/* TAB 3: SYNTHESIS CHAMBER */}
        {activeTab === "printer" && (
          <div className="animate-fade-in max-w-4xl mx-auto space-y-6">
            <MolecularPrinter 
              drink={printingDrink} 
              onClose={() => setPrintingDrink(null)}
            />
          </div>
        )}

      </main>

      {/* Immersive Footer */}
      <footer className="max-w-7xl mx-auto px-6 pt-8 pb-12 mt-16 border-t border-white/10 text-[10px] text-slate-500 font-mono flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
        <div>LOCATION: SECTOR 7G // DISTRICT NEON</div>
        <div className="flex items-center gap-2">
          <div className="pulse-cyan animate-pulse shrink-0" />
          <span className="text-[#00f2ff] tracking-[1px] font-bold">SYSTEMS OPTIMAL</span>
        </div>
        <div>© 2896 NEON CORTEX SYSTEMS // CLOUD PORT SECURED</div>
      </footer>
    </div>
  );
}

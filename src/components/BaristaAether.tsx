import React, { useState } from "react";
import { Sparkles, Brain, Sliders, MessageSquareCode, ShieldAlert, Cpu } from "lucide-react";
import { CustomizedDrink } from "../types";

interface BaristaAetherProps {
  onDrinkGenerated: (drink: CustomizedDrink) => void;
  onRequestSynthesis: (drink: CustomizedDrink) => void;
  onSelectTab: (tab: string) => void;
}

export default function BaristaAether({ onDrinkGenerated, onRequestSynthesis, onSelectTab }: BaristaAetherProps) {
  const [mood, setMood] = useState<string>("Hyperkinetic Inspiration");
  const [stress, setStress] = useState<number>(65);
  const [focus, setFocus] = useState<string>("Synaptic Speed-up");
  const [preferences, setPreferences] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const moodOptions = [
    "Hyperkinetic Inspiration",
    "Quantum Melancholy",
    "Overclocked Stress",
    "Atmospheric Calm",
    "Sub-orbital Fatigue"
  ];

  const focusObjectives = [
    { value: "Synaptic Speed-up", label: "Synaptic Speed-up (Alpha Waves)" },
    { value: "Cortical Oasis", label: "Cortical Oasis (Theta Relaxation)" },
    { value: "Serotonous Synthesis", label: "Serotonous Synthesis (Creative flow)" },
    { value: "Temporal Dilation", label: "Temporal Dilation (Deep reflection)" }
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/barista/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mood,
          stress: `${stress}%`,
          focus,
          preferences: preferences || "No specific limit"
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AETHER failed to parse coffee vectors.");
      }

      onDrinkGenerated(data);
    } catch (err: any) {
      console.error(err);
      setError(
        err.message ||
        "AETHER cognitive system offline. Please double check that you have added your GEMINI_API_KEY inside the Secrets panel of your AI Studio environment."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6" id="barista_panel">
      <div className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.02]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center border border-pink-500/20">
            <Cpu className="w-5 h-5 text-pink-400 rotate-45" />
          </div>
          <div>
            <h3 className="font-display font-medium text-white text-base">AETHER Cognitive Node</h3>
            <p className="text-xs text-slate-400 font-mono">Neural Barista Model: gemini-3.5-flash</p>
          </div>
        </div>
        <div className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px] uppercase border border-emerald-500/20 animate-pulse">
          ● Synaptic Link Active
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Input parameters */}
        <div className="glass-blur-card rounded-2xl p-6 border border-white/5 space-y-6">
          <div className="flex items-center gap-2 mb-2 pb-4 border-b border-white/5">
            <Sliders className="w-5 h-5 text-pink-400" />
            <h4 className="font-display text-lg font-medium text-white">Biometric Telemetry Mapping</h4>
          </div>

          <form onSubmit={handleGenerate} className="space-y-5">
            <div>
              <label className="block text-xs font-mono text-pink-400 uppercase tracking-widest mb-2">
                Biometric Mood State
              </label>
              <div className="grid grid-cols-1 gap-2">
                {moodOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setMood(opt)}
                    className={`text-left px-4 py-2.5 rounded-lg border text-sm font-sans transition-all duration-300 ${
                      mood === opt
                        ? "bg-pink-500/10 text-pink-300 border-pink-400/40 shadow-[0_0_15px_rgba(236,72,153,0.15)]"
                        : "bg-slate-900/40 text-slate-400 border-white/5 hover:border-white/10 hover:bg-slate-800/40"
                    }`}
                  >
                    <span className="flex items-center justify-between">
                      <span>{opt}</span>
                      {mood === opt && <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-ping" />}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-pink-400 uppercase tracking-widest mb-2">
                <span>Central Nervous Stress Load</span>
                <span className="text-white">{stress}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={stress}
                onChange={(e) => setStress(Number(e.target.value))}
                className="w-full accent-pink-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>Restorative Serenity</span>
                <span>Sympathetic Flight-or-Fight</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-pink-400 uppercase tracking-widest mb-2">
                Main Cognitive Objective
              </label>
              <select
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-slate-300 text-sm focus:outline-none focus:border-pink-500/50"
              >
                {focusObjectives.map((obj) => (
                  <option key={obj.value} value={obj.value} className="bg-slate-950 text-slate-300">
                    {obj.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-pink-400 uppercase tracking-widest mb-2">
                Custom Modifiers (AI Prompter)
              </label>
              <textarea
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                placeholder="e.g. 'Add high-density moon custard fat, make it dairy-free orbital oat, zero sugar, double thermal foam...'"
                rows={3}
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-slate-300 text-sm placeholder-slate-600 focus:outline-none focus:border-pink-500/50"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-display font-medium text-sm transition-all duration-500 flex items-center justify-center gap-2 select-none relative overflow-hidden ${
                loading
                  ? "bg-pink-600/30 text-pink-300/70 border border-pink-500/20 cursor-wait"
                  : "bg-gradient-to-r from-pink-500 to-indigo-600 text-white shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] active:scale-[0.99]"
              }`}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-pink-400 border-t-transparent rounded-full animate-spin" />
                  <span>AETHER Calculating Molecular Vectors...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-pink-200 animate-pulse" />
                  <span>Transmit Biometrics & Synthesize Drink</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right: Recipe results / Tutorial info */}
        <div className="flex flex-col justify-between">
          {error ? (
            <div className="glass-blur-card rounded-2xl p-6 border border-red-500/20 bg-red-950/10 flex-grow space-y-4">
              <div className="flex items-start gap-3">
                <ShieldAlert className="w-6 h-6 text-red-400 shrink-0 mt-0.5 animate-bounce" />
                <div>
                  <h4 className="font-display font-medium text-white text-base">Holographic Grid Disruption</h4>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    AETHER is missing its core cognitive chip. Your application contains the necessary logic, but a secure
                    secret key is required to make outbound AI recommendations.
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 space-y-3">
                <p className="text-xs text-slate-400 leading-relaxed font-mono">
                  <span className="text-red-400">STATUS 403:</span> GEMINI_API_KEY not found in server context.
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  To complete this immersive luxury cafe experience:
                </p>
                <ol className="text-xs text-pink-300 list-decimal pl-4 space-y-1">
                  <li>Navigate to the top of your AI Studio interface and select <strong className="text-white">Settings</strong>.</li>
                  <li>Click <strong className="text-white">Secrets</strong>.</li>
                  <li>Add a new Secret named <code className="bg-slate-900 px-1 border border-white/10 rounded text-pink-400 font-mono">GEMINI_API_KEY</code> with your Gemini key.</li>
                  <li>The dev server automatically reloads. Proceed to transmit!</li>
                </ol>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onSelectTab("lounge")}
                  className="px-4 py-2 text-xs font-mono bg-white/5 text-white rounded-lg border border-white/10 hover:bg-white/10 transition duration-300"
                >
                  ← Select from Prestigious Cafe Presets instead
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-blur-card rounded-2xl p-6 border border-white/5 bg-slate-900/20 flex-grow flex flex-col justify-center text-center space-y-6">
              <div className="max-w-md mx-auto space-y-4 py-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-pink-500/10 to-indigo-500/10 flex items-center justify-center mx-auto border border-white/5 animate-pulse">
                  <Brain className="w-8 h-8 text-pink-400" />
                </div>
                <h4 className="font-display text-xl text-white font-medium tracking-tight">
                  Awaiting Neural Impulse
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Select your current biorhythm descriptors on the left telemetry pad.
                  AETHER will process your neural load and instantly construct a custom molecular liquid matrix in real-time.
                </p>
                <div className="flex items-center justify-center gap-2 text-xs font-mono text-slate-500">
                  <MessageSquareCode className="w-4 h-4" />
                  <span>Real-time JSON molecular schema parsing</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

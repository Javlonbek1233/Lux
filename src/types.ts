export interface CustomizedDrink {
  name: string;
  type: string;
  description: string;
  kelvinTemp: number;
  glowColor: string;
  quantumSpin: string;
  molecularDensity: number;
  stimulantLevel: string;
  notes: string[];
  instructions: string[];
  baristaNote: string;
}

export interface PresetBeverage {
  name: string;
  type: string;
  description: string;
  kelvinTemp: number;
  glowColor: string;
  quantumSpin: string;
  molecularDensity: number;
  stimulantLevel: string;
  notes: string[];
  instructions: string[];
  baristaNote: string;
}

export interface ArchitectureHighlight {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  coordinate: { x: number; y: number }; // Percentage coordinate for overlay hotspots on the generated picture
}

export const PRESET_BEVERAGES: PresetBeverage[] = [
  {
    name: "Nova Espresso",
    type: "Plasma Infusion",
    description: "An ultra-dense micro-arabica concentrate with shimmering golden vectors suspended in energized thermal foam.",
    kelvinTemp: 345,
    glowColor: "#ff5500",
    quantumSpin: "Up",
    molecularDensity: 0.9,
    stimulantLevel: "180% Bio-acceleration",
    notes: ["comet dust cocoa", "stellar hazelnut", "ionized honey residue"],
    instructions: [
      "Charge quantum pressure chamber to 18 Pa",
      "Siphon ultra-dense Arabica lipids through ionizer",
      "Embellish with suspended gold nano-leaf platelets"
    ],
    baristaNote: "Intended for rapid cognitive acceleration and hyper-focus. Best consumed in a single continuous gulp."
  },
  {
    name: "Aether Matcha Latte",
    type: "Zen Coherent Infusion",
    description: "Ultrasonic emulsified high-altitude organic matcha leaves suspended in structured sweet almond lipid matrices.",
    kelvinTemp: 335,
    glowColor: "#00ff66",
    quantumSpin: "Entangled",
    molecularDensity: 0.5,
    stimulantLevel: "80% Slow-release L-theanine",
    notes: ["dew-drop sweetness", "emerald marine salt", "ozone-whipped foam"],
    instructions: [
      "Whisk stone-ground matcha using 8,000 RPM sonic blender",
      "Inject micro-foamed organic almond vapor at 335K",
      "Gently align the spin states to an Entangled pattern"
    ],
    baristaNote: "Brings serene tranquility and flawless clarity to tired biometric nodes. Recommended for creative deep writing sessions."
  },
  {
    name: "Nebular Cold Brew",
    type: "Zero-Gravity Cryo-Drip",
    description: "Extracted under absolute zero-oxygen nitrogen pressure for 36 hours for absolute chemical clarity.",
    kelvinTemp: 277,
    glowColor: "#00f2fe",
    quantumSpin: "Coherent",
    molecularDensity: 0.3,
    stimulantLevel: "150% Extended Caffeine Lock",
    notes: ["pure liquid stardust", "frozen dark cherry", "black orchid nectar"],
    instructions: [
      "Slow-drip single origin Ethiopian grounds inside vacuum cryo-shield",
      "Infuse active liquid nitrogen streams to secure clean esters",
      "Pour over a single molecularly polished clear ice cube"
    ],
    baristaNote: "Crisp as the deep cosmos. This cold brew acts as a cold, electric shockwave of mental efficiency."
  },
  {
    name: "Singularity White Mocha",
    type: "Gravitational Dark Matter Brew",
    description: "Deep obsidian espresso pulled through condensed condensed white cocoa fat blocks and high-density cream clusters.",
    kelvinTemp: 340,
    glowColor: "#da00ff",
    quantumSpin: "Superposed",
    molecularDensity: 0.95,
    stimulantLevel: "120% Sugar-Fuelled Jet-stream",
    notes: ["burned caramel stardust", "velvety white cocoa", "quantum vanilla bean"],
    instructions: [
      "Extract deep-roast arabica directly into condensed cold white chocolate paste",
      "Inject heavy steamed dairy lipids forming a dual planetary orbit motif",
      "Layer with a dense violet luminescent sugar emulsion"
    ],
    baristaNote: "A decadent, black-hole gravity of flavor representing culinary masterclasses of the high solar systems."
  }
];

export const ARCHITECTURE_HIGHLIGHTS: ArchitectureHighlight[] = [
  {
    id: "quantum_siphon",
    title: "Quantum Siphon Chambers",
    subtitle: "High-Pressure Brewing Array",
    description: "These massive glowing pillars contain automated hyper-pressure glass chambers that extract pure oils from high-altitude organic coffee grounds in deep space vacuum conditions.",
    icon: "Cpu",
    coordinate: { x: 30, y: 35 }
  },
  {
    id: "anti_gravity_siphons",
    title: "Levitating Fluid Siphons",
    subtitle: "Aerosol Coffee Levitation",
    description: "Utilizes acoustic tractor beams to levitate pristine liquid droplets in floating orbits, allowing perfect, non-container temperature settling and aeration.",
    icon: "RotateCw",
    coordinate: { x: 50, y: 65 }
  },
  {
    id: "holographic_rail",
    title: "Holographic Projection Rail",
    subtitle: "Active Menu & Architecture Telemetry",
    description: "Projecting live menus directly into the vapor of nitrogen coolers. Beautiful neon interfaces allow patrons to dial in their custom molecular structures with wave of a hand.",
    icon: "Sparkles",
    coordinate: { x: 70, y: 45 }
  },
  {
    id: "quiet_dome",
    title: "Sonic Resonance Dampeners",
    subtitle: "Silent Dining Zones",
    description: "Overhead micro-frequent emitters cancel external sounds, wrapping each modern leather lounge chair in an oasis of absolute, tranquil silence for premium coffee dialog.",
    icon: "Coffee",
    coordinate: { x: 80, y: 15 }
  }
];

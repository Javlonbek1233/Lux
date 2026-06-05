import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Lazily initialize general client to prevent crash if key is missing when launching
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not defined in the environment. Please configure your secrets in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for AI Barista Recommendation
  app.post("/api/barista/recommend", async (req, res) => {
    try {
      const { mood, stress, focus, preferences } = req.body;
      const client = getGeminiClient();

      const prompt = `A customer approaches the bar at a futuristic luxury cafe.
- Customer's Mood: ${mood || "neutral"}
- Stress Level: ${stress || "medium"}
- Core Focus Goal: ${focus || "cognitive relaxation"}
- Personal Taste/Ingredient Preferences: ${preferences || "none"}

Create a highly stylized, luxury sci-fi molecular coffee recommendation for them. Speak in the persona of 'AETHER', the super-intelligent quantum barista of this futuristic architectural oasis. Be elite, sophisticated, welcoming, and poetic in your design choices.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are 'AETHER', a sophisticated and poetic artificial intelligence barista representing a ultra-luxury futuristic architectural cafe. You specialize in crafting unique molecular coffee pairings tailored to biometric attributes (mood, stress, focus, taste buds).",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "The name of the customized coffee drink, creative sci-fi style" },
              type: { type: Type.STRING, description: "Drink style category (e.g., Molecular Brew, Quantum Infusion, Galactic Roast)" },
              description: { type: Type.STRING, description: "A high-end, evocative luxury sci-fi description of the drink" },
              kelvinTemp: { type: Type.INTEGER, description: "Ideal serving temperature in Kelvin (e.g. 275 to 350)" },
              glowColor: { type: Type.STRING, description: "Luminescent glowing neon hex color of the drink (e.g. '#00f2fe' or '#ff007f' or '#9d00ff' or '#39ff14')" },
              quantumSpin: { type: Type.STRING, description: "Suggested serving quantum state: Up, Down, Entangled, or Superposed" },
              molecularDensity: { type: Type.NUMBER, description: "Simulated texture density from 0.1 (extremely light foam) to 1.0 (thick rich syrup)" },
              stimulantLevel: { type: Type.STRING, description: "Sci-fi stimulant level description (e.g., '150% Bio-acceleration', 'Neutralized Decaf', 'Double Quantum Flux')" },
              notes: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "An array of 3 taste notes, creative sci-fi luxury"
              },
              instructions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "An array of 3-4 steps for the molecular synthesizer"
              },
              baristaNote: { type: Type.STRING, description: "A warm, intelligent, elite barista response tailored to the customer's mood" }
            },
            required: ["name", "type", "description", "kelvinTemp", "glowColor", "quantumSpin", "molecularDensity", "stimulantLevel", "notes", "instructions", "baristaNote"]
          }
        }
      });

      if (!response.text) {
        throw new Error("Empty response received from server-side model.");
      }

      const drinkData = JSON.parse(response.text.trim());
      res.json(drinkData);
    } catch (error: any) {
      console.error("AI Barista error:", error);
      res.status(500).json({ error: error.message || "An unexpected error occurred during beverage synthesis planning. Please check that GEMINI_API_KEY is configured." });
    }
  });

  // Serve static assets and handle routing
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Futuristic Luxury Cafe Backend] Online & ready at http://localhost:${PORT}`);
  });
}

startServer();

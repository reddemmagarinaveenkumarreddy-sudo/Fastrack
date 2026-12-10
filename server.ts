import "dotenv/config";
import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

interface SourceLink {
  title: string;
  url: string;
}

function extractGroundingSources(response: unknown): SourceLink[] {
  const r = response as {
    candidates?: Array<{
      groundingMetadata?: {
        groundingChunks?: Array<{
          web?: { uri?: string; title?: string };
        }>;
      };
    }>;
  };
  const chunks = r?.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
  const seen = new Set<string>();
  const sources: SourceLink[] = [];

  for (const chunk of chunks) {
    const uri = chunk?.web?.uri;
    const title = chunk?.web?.title;
    if (uri && (uri.startsWith("https://") || uri.startsWith("http://")) && !seen.has(uri)) {
      seen.add(uri);
      sources.push({
        title: title?.trim() || new URL(uri).hostname,
        url: uri,
      });
    }
  }
  return sources.slice(0, 8);
}

function stripJsonCodeFences(raw: string): string {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced && fenced[1]) {
    return fenced[1].trim();
  }
  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }
  return trimmed;
}

const ALLOWED_COUNTRIES = new Set([
  "India",
  "United States",
  "Germany",
  "United Kingdom",
  "Japan",
  "United Arab Emirates",
  "Global",
]);

const ALLOWED_CURRENCIES = new Set(["INR", "USD", "EUR", "GBP", "JPY", "AED"]);

async function startServer() {
  const app = express();
  app.set("trust proxy", 1);
  app.use(express.json({ limit: "64kb" }));

  app.get("/api/health", (_req, res) => {
    const geminiReady = Boolean(getGeminiClient());
    res.json({
      ok: true,
      aiReady: geminiReady,
      timestamp: new Date().toISOString(),
    });
  });

  app.post("/api/ai/ask", async (req, res) => {
    try {
      const body = req.body as {
        question?: unknown;
        country?: unknown;
        currency?: unknown;
        history?: unknown;
      };

      const question = typeof body?.question === "string" ? body.question.trim() : "";
      if (!question || question.length > 1200) {
        res.status(400).json({ error: "Please enter a valid question under 1,200 characters." });
        return;
      }

      const country =
        typeof body?.country === "string" && ALLOWED_COUNTRIES.has(body.country)
          ? body.country
          : "India";
      const currency =
        typeof body?.currency === "string" && ALLOWED_CURRENCIES.has(body.currency)
          ? body.currency
          : country === "India"
            ? "INR"
            : "USD";

      const rawHistory = Array.isArray(body?.history) ? body.history.slice(-6) : [];
      const historyLines = rawHistory
        .filter(
          (item): item is { role: string; text: string } =>
            Boolean(item) &&
            typeof item === "object" &&
            typeof (item as { role?: unknown }).role === "string" &&
            typeof (item as { text?: unknown }).text === "string"
        )
        .map((item) => `${item.role === "user" ? "User" : "Expert"}: ${item.text.slice(0, 600)}`)
        .join("\n");

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            "The AI service key is not configured on the server yet. Please ensure GEMINI_API_KEY is set in Settings > Secrets.",
        });
        return;
      }

      const systemInstruction = `You are AI CAR EXPERT, an authoritative worldwide automobile encyclopedia, mechanical engineering educator, and ownership cost analyst.
Target market context: Country = ${country}, Currency = ${currency}. (For India, always use INR in ₹ Lakhs/Crores; for other countries use their local currency ${currency}).

STRICT ACCURACY & NON-FABRICATION POLICY:
1. NEVER invent or guess car prices, engine displacement, horsepower, torque, mileage/range, 0-100 km/h figures, or NCAP safety ratings.
2. Rely on Google Search grounding to verify current specifications and prices.
3. Explicitly distinguish between [Verified] facts (from manufacturer spec sheets, NCAP, ARAI/WLTP/EPA) and [Estimate] values (on-road taxes, insurance, fuel/charging, maintenance, repair ranges, used market pricing).
4. If a specific metric or price is unavailable for the requested region, state "Not verified for ${country}" instead of fabricating a figure.
5. Always mention: Source/Authority, Country/Market, Model Year, and Data Reference Date when discussing specific car specs or pricing.
6. Keep explanations beginner-friendly yet technically complete (use clear bullet headings, simple English analogies for mechanical concepts, and structured comparisons when comparing cars or powertrains).`;

      const prompt = historyLines
        ? `Previous context:\n${historyLines}\n\nCurrent question: ${question}`
        : question;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction,
          tools: [{ googleSearch: {} }],
        },
      });

      const answer = response.text?.trim();
      if (!answer) {
        res.status(502).json({ error: "No response was generated. Please refine your query." });
        return;
      }

      const sources = extractGroundingSources(response);

      res.json({
        answer,
        sources,
        country,
        currency,
        retrievedAt: new Date().toISOString().split("T")[0],
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to process automotive query.";
      console.error("AI ask error:", message);
      if (message.includes("API_KEY_INVALID") || message.includes("PERMISSION_DENIED")) {
        res.status(401).json({
          error: "API key rejected or missing. Please verify your GEMINI_API_KEY in Settings > Secrets.",
        });
        return;
      }
      if (message.includes("RESOURCE_EXHAUSTED")) {
        res.status(429).json({
          error: "AI request quota temporarily reached. Please retry in a moment.",
        });
        return;
      }
      res.status(500).json({ error: "Unable to complete AI automotive research right now." });
    }
  });

  app.post("/api/ai/car-lookup", async (req, res) => {
    try {
      const body = req.body as {
        query?: unknown;
        country?: unknown;
        currency?: unknown;
      };

      const query = typeof body?.query === "string" ? body.query.trim() : "";
      if (!query || query.length > 180) {
        res.status(400).json({ error: "Please enter a valid brand and car model name." });
        return;
      }

      const country =
        typeof body?.country === "string" && ALLOWED_COUNTRIES.has(body.country)
          ? body.country
          : "India";
      const currency =
        typeof body?.currency === "string" && ALLOWED_CURRENCIES.has(body.currency)
          ? body.currency
          : country === "India"
            ? "INR"
            : "USD";

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            "The AI service key is not configured on the server yet. Please ensure GEMINI_API_KEY is set in Settings > Secrets.",
        });
        return;
      }

      const prompt = `Look up real, verified specifications and pricing for the automobile: "${query}" for market "${country}" (currency: ${currency}).
Return ONLY a valid JSON object (no extra prose outside JSON) with this exact shape:
{
  "brand": "string",
  "model": "string",
  "manufacturingCountry": "string",
  "launchYear": "string",
  "modelYear": "string",
  "segment": "string",
  "generations": ["string"],
  "variants": [
    { "name": "string", "powertrain": "string", "exShowroomOrMsrp": "string", "priceStatus": "Verified" | "Estimate" }
  ],
  "engine": {
    "type": "string",
    "displacement": "string",
    "cylinders": "string",
    "horsepower": "string",
    "torque": "string",
    "rpmPeak": "string",
    "transmission": "string"
  },
  "performance": {
    "zeroToHundred": "string",
    "topSpeed": "string",
    "efficiencyOrRange": "string",
    "efficiencyStandard": "string"
  },
  "features": ["string"],
  "safety": {
    "rating": "string",
    "agency": "string",
    "highlights": ["string"]
  },
  "pricing": {
    "country": "${country}",
    "currency": "${currency}",
    "exShowroomOrMsrp": "string",
    "exShowroomStatus": "Verified" | "Estimate",
    "estimatedOnRoad": "string",
    "usedEstimate3Yr": "string",
    "annualMaintenanceEstimate": "string",
    "engineReplacementEstimate": "string"
  },
  "sourceName": "string",
  "lastUpdated": "string"
}
Rules: Never invent specs or prices. If a value is not verifiable via search, set it to "Not verified".`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const rawText = response.text?.trim() ?? "";
      const jsonText = stripJsonCodeFences(rawText);
      let parsed: Record<string, unknown>;
      try {
        parsed = JSON.parse(jsonText) as Record<string, unknown>;
      } catch {
        res.status(502).json({
          error: "Could not parse structured specifications for that vehicle. Try the Ask AI Expert search.",
        });
        return;
      }

      const sources = extractGroundingSources(response);

      res.json({
        car: parsed,
        sources,
        retrievedAt: new Date().toISOString().split("T")[0],
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Lookup failed.";
      console.error("Car lookup error:", message);
      res.status(500).json({ error: "Unable to complete live vehicle lookup right now." });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI CAR EXPERT server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();

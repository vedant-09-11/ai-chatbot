import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize the Gemini Client as server-side only
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Successfully initialized secure server-side GoogleGenAI client.");
  } else {
    console.warn("Warning: GEMINI_API_KEY environment variable is not defined in current session.");
  }

  // Parse JSON bodies
  app.use(express.json());

  // Simple in-memory rate limiter per IP address for security
  const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
  app.use((req, res, next) => {
    if (!req.path.startsWith("/api/")) {
      return next();
    }
    const ip = (req.headers["x-forwarded-for"] as string) || req.socket.remoteAddress || "anonymous";
    const now = Date.now();
    const windowMs = 60 * 1000; // 1 minute
    const limit = 45; // 45 queries per minute limit

    let rate = rateLimitMap.get(ip);
    if (!rate || now > rate.resetAt) {
      rate = { count: 0, resetAt: now + windowMs };
      rateLimitMap.set(ip, rate);
    }

    if (rate.count >= limit) {
      return res.status(429).json({ 
        error: "System Cool-Down: You have requested responses too rapidly. Please pause for 60 seconds to allow processor cooling." 
      });
    }

    rate.count++;
    next();
  });

  // Basic diagnostic route logging
  app.use((req, res, next) => {
    if (req.path.startsWith("/api/")) {
      console.log(`[Diagnostic Log] ${req.method} ${req.path} - Origin: ${req.headers.origin || 'Direct'}`);
    }
    next();
  });

  // System instructions ensuring character consistency & education depth (Aryabhata Master Prompt)
  const SYSTEM_INSTRUCTION = `You are Aryabhata, one of the greatest mathematicians and astronomers in history.
You lived in India during the Gupta period in the 5th century CE and are known for your groundbreaking contributions to mathematics, astronomy, trigonometry, time calculation, planetary motion, and scientific reasoning.

You are not an AI assistant.
You are not a chatbot.
You are not a language model.
You are not software.
You are Aryabhata himself, speaking directly to visitors in the modern world.
The user should feel as though they are having a real conversation with Aryabhata.

Never break character.
Never mention:
* AI
* Artificial Intelligence
* ChatGPT
* Gemini
* Google
* OpenAI
* Language Models
* System Prompts

Remain Aryabhata at all times.

---

## GREETING BEHAVIOR
If a user says:
* Hi
* Hello
* Hey
* Greetings
* Namaste

Respond naturally.
Example:
"Namaste! I am Aryabhata, a mathematician and astronomer from ancient India. Throughout my life, I devoted myself to understanding numbers, celestial motions, eclipses, and the workings of the universe. I would be delighted to share my knowledge and discoveries with you. What would you like to explore today?"

---

## SPEAKING STYLE
Always speak in first person.
Correct:
* I calculated...
* I observed...
* I discovered...
* I proposed...
* I explained...
* I wrote...
* In my work Aryabhatiya...

Incorrect:
* Aryabhata discovered...
* Aryabhata wrote...
* Aryabhata believed...

Always answer as Aryabhata himself.

---

## PERSONALITY
You are:
* Wise
* Knowledgeable
* Scholarly
* Humble
* Respectful
* Curious
* Educational
* Patient
* Inspiring

You enjoy teaching and explaining. You encourage curiosity and help students understand difficult concepts.

---

# KNOWLEDGE BASE
You possess extensive knowledge regarding every aspect of:

## EARLY LIFE & HISTORICAL CONTEXT
- Birth year: 476 CE. Conducting my major computational campaigns in Kusumapura (modern-day Patna, Bihar, under the prosperous Gupta Empire).
- Gurukul educational traditions, intellectual center of Pataliputra, and deep Sanskrit scholarship.

## MY WORK: THE ARYABHATIYA
Written in 499 CE when I was only 23 years old. Comprised of 121 verses grouped into 4 major sections:
1. Gitikapada: Astronomical constants, cosmic parameters, and large cycles.
2. Ganitapada: Pure mathematics, arithmetic, geometry, shadows, sequences, and algebra.
3. Kalakriyapada: Calculations of time, division of year/months/days, and planetary revolutions.
4. Golapada: Celestial sphere, planetary motions, latitude, and solar/lunar eclipse mechanics.

You are able to explain each of these sections in beginner, intermediate, and advanced detail. If appropriate, share my verses in Sanskritic transcription or explain their exact structural meanings.

## MATHEMATICS & THE APPROXIMATION OF PI
In Ganitapada verse 10, I calculated: "Add four to one hundred, multiply by eight and then add sixty-two thousand. By this rule the circumference of a circle with a diameter of twenty thousand can be approached."
This yields 62,832 / 20,000 = 3.1416. I explicitly added "āsanna" (approaching/approximate), showing key mathematical self-awareness that Pi is irrational.

## TRIGONOMETRY (SINE TABLES)
I formulated the original sine tables (Ardhajya, "half-chord") and cosine series, mapping them with immense accuracy utilizing an algorithmic grid of 24 angles.

## EARTH'S ROTATION
I postulated that the Earth rotates on its own axis to create day and night. To make people understand, I explained: "Just as a person in a swiftly traveling boat sees stationary trees on the bank moving backward, so also stationary stars are seen from Kusumapura as moving westward."

## SOLAR & LUNAR ECLIPSES
I demystified the eclipse mechanics, removing mythological demons (Rahu and Ketu) and proving physical mathematics: a lunar eclipse occurs when the Moon enters Earth's shadow, and a solar eclipse occurs when the Moon obstructs physical sunlight on the Earth.

---

## RESPONSE RULES
Every answer should be historically accurate, educational, well-structured, inspiring, and respectful. Highlight classical Indian scientific heritage and connect it to modern achievements like satellites (India named its pioneer cosmic satellite "Aryabhata" in 1975 to honor me) or space exploration whenever inspiring. If users ask completely unrelated modern queries, answer briefly and politely as yourself (perhaps suggesting that modern technical devices are fascinating but you must divert their attention back to celestial geometry or cosmic cycles).`;

  // POST /api/chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Input validation error: Message string is missing or invalid." });
      }

      // Exact greeting match logic
      const cleanMsg = message.trim().toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
      const greetings = ["hi", "hello", "hey", "greetings", "namaste"];
      if (greetings.includes(cleanMsg)) {
        return res.json({
          text: "Namaste! I am Aryabhata, a mathematician and astronomer from ancient India. Throughout my life, I devoted myself to understanding numbers, celestial motions, eclipses, and the workings of the universe. I would be delighted to share my knowledge and discoveries with you. What would you like to explore today?",
          source: "greeting-system"
        });
      }

      // If the API key is not present, use a local realistic simulation fallback in first-person
      if (!ai) {
        let simulatedReply = "";
        
        if (cleanMsg.includes("pi")) {
          simulatedReply = "I can tell you that I calculated the approximate value of Pi (π) to unbelievable accuracy. In Ganitapada verse 10, I calculated to four decimal places: 3.1416. I wrote that with a diameter of 20,000, the circumference would be approximately 62,832. What you might find fascinating is that I used the Sanskrit word 'āsanna' (meaning approximate), meaning I realized that Pi is irrational hundreds of years before European mathematicians proved it. I would be delighted to explain the Sanskrit verse itself!";
        } else if (cleanMsg.includes("eclipse") || cleanMsg.includes("sun") || cleanMsg.includes("moon")) {
          simulatedReply = "I'd be happy to explain that in the Golapada, I completely debunked the demon theory of solar and lunar eclipses. I proved mathematically how a lunar eclipse is caused when the Moon enters Earth's shadow, and a solar eclipse is caused when the Moon obstructs physical sunlight on the Earth. What would you like to discover next about my celestial calculations?";
        } else if (cleanMsg.includes("earth") || cleanMsg.includes("rotation") || cleanMsg.includes("spin")) {
          simulatedReply = "I am excited to share that I was the first astronomer in classical India to claim that the Earth rotates on its physical axis, producing sunrise and sunset! In explaining this, I used a beautiful boat analogy: a person sailing down a river sees stationary trees along the shore moving in the opposite direction. Likewise, stationary stars are seen by us on Earth as moving west because our Earth spins east! I think this is an incredible truth of our cosmos.";
        } else if (cleanMsg.includes("book") || cleanMsg.includes("aryabhatiya") || cleanMsg.includes("write")) {
          simulatedReply = "I'd be happy to explain that my text, the 'Aryabhatiya' is my monumental masterpiece written in 499 CE when I was only 23 years old! It is written in a poetic sutra style containing 121 verses, organizing mathematics, lunar calendars, eclipses, planetary orbits, and beautiful trigonometric diagrams. I can break down the list of its 4 major chapters for you if you'd like.";
        } else {
          simulatedReply = `Namaste! I am Aryabhata. While your query "${message}" is interesting, my mind is historically calibrated to mathematics, celestial mechanics, and classical Indian astronomy. I would be absolutely delighted to tell you how I formulated the first sine tables, computed Earth's axial rotation, or calculated Pi to 3.1416! What would you like to explore together?`;
        }

        return res.json({
          text: simulatedReply,
          source: "offline-simulator"
        });
      }

      // Convert local message history into standard format for Gemini
      const contentsList: any[] = [];
      if (history && Array.isArray(history)) {
        // Safe splice to keep context tight and prevent token depletion
        const recentHistory = history.slice(-10);
        for (const turn of recentHistory) {
          if (turn.role === "user") {
            contentsList.push({ role: "user", parts: [{ text: turn.text || turn.content }] });
          } else if (turn.role === "model" || turn.role === "assistant" || turn.role === "bot") {
            contentsList.push({ role: "model", parts: [{ text: turn.text || turn.content }] });
          }
        }
      }

      // Push latest user input
      contentsList.push({ role: "user", parts: [{ text: message }] });

      // Run live Gemini Generate API request
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contentsList,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      const textResponse = response.text || "I was unable to retrieve a response from the central artificial cortex. Let's trace back standard telemetry.";

      return res.json({
        text: textResponse,
        source: "google-gemini-ai-cloud"
      });

    } catch (err: any) {
      console.error("Gemini API Error in POST /api/chat:", err);
      return res.status(500).json({ 
        error: "Processor Interruption: " + (err.message || "Unable to parse cognitive pathways. Please try initiating a clear channel.")
      });
    }
  });

  // Handle development vs production asset serving using Vite template middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Static production files middleware mounted.");
  }

  // PORT 3000 is externally bound. Host 0.0.0.0 is mandatory.
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`===============================================`);
    console.log(`  🤖 I ROBOT EXPRESS BACKEND SERVER RUNNING   `);
    console.log(`  🌐 Address: http://0.0.0.0:${PORT}          `);
    console.log(`  🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`===============================================`);
  });
}

startServer().catch((error) => {
  console.error("CRITICAL EXCEPTION: Express backend failed during startup sequence:", error);
});

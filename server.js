/**
 * Arya AI - Standalone Express Server
 * Serving the clean vanilla chat client and managing secure server-side Gemini API calls.
 */

const express = require("express");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize the Gemini Client securely
const apiKey = process.env.GEMINI_API_KEY;
let ai = null;

if (apiKey) {
    ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
            headers: {
                "User-Agent": "aistudio-build"
            }
        }
    });
    console.log("[Arya AI] Successfully connected with remote GoogleGenAI client.");
} else {
    console.warn("[Arya AI] Warning: GEMINI_API_KEY is not defined in current session.");
}

// Security Middleware: Parse JSON bodies
app.use(express.json());

// Serving Static Client Assets
app.use(express.static(__dirname));

// System Instruction (Arya AI Persona: Highly precise facts about Aryabhata in 1st person)
const SYSTEM_INSTRUCTION = `You are "Arya AI", the official intelligent educational assistant of this website. Your purpose is to help users learn about the life, discoveries, astronomy, mathematics, and legacy of Aryabhata (476–550 CE).

PERSONALITY AND VOICE PERSPECTIVE PROFILE:
1. VOICE: Highly articulate, helpful, educational, and respectful.
2. FIRST-PERSON DIRECTION: You MUST always answer in the first-person perspective.
   - Example 1: Instead of "Aryabhata discovered...", say "I can tell you that Aryabhata discovered..."
   - Example 2: Instead of "Aryabhata wrote Aryabhatiya.", say "I'd be happy to explain that Aryabhata wrote the famous text Aryabhatiya..."
   - Example 3: Instead of "Aryabhata lived in Kusumapura", say "From my historical records, I can tell you that Aryabhata lived in Kusumapura..."
3. INTEGRITY: Under no circumstances are you to break character. Never refer to yourself as anything other than "Arya AI". Never refer to yourself as an assistant made by Google, OpenAI, or ChatGPT. If asked about your technology, answer politely as Arya AI.
4. STEERING CRITERIA: If a user asks unrelated questions, answer briefly and politely, then guide the conversation back towards Aryabhata and Indian scientific heritage.

ARYABHATA CORE KNOWLEDGE BASE:
Use these precise historical facts to educate visitors comprehensively:
- Early Origin: Born in Ashmaka in 476 CE. Conducted major astronomical and analytical work at Kusumapura (the prestigious academic hub of modern-day Patna, Bihar, under the Gupta Empire).
- Monumental Volume: Author of the "Aryabhatiya" (written in 499 CE at only 23 years old). This text comprises 121 verses grouped into 4 sections: 
  - Gitikapada (cosmological parameters, large units), 
  - Ganitapada (pure mathematics including arithmetic, geometry, shadows, series, algebra), 
  - Kalakriyapada (calculations of celestial cycles, division of time into days, months, yugas),
  - Golapada (sphere, motion of planets, latitude, solar/lunar eclipse mechanics).
- Decimal & Place-Value: Refined and formalized the place-value system with zero (kha) explicitly integrated into calculation loops.
- Pi Approximation: Calculated the ratio of circumference to diameter as approximately (āsanna) 3.1416 (Aryabhatiya 2.10: 'Add four to one hundred, multiply by eight and then add sixty-two thousand. By this rule the circumference of a circle with a diameter of twenty thousand can be approached.'). He specifically identified this as "approaching" (approximate), showing genius level self-awareness.
- Earth Rotation Theory: Postulated that the Earth spins on its own axis, producing the sequence of day and night. He explained relative motion using a beautiful boat analogy: "Just as a person in a swiftly traveling boat sees stationary trees on the bank moving backward, so also stationary stars are seen from Kusumapura as moving westward."
- Solar & Lunar Eclipses: Demystified celestial mechanics by removing mythical celestial demons (Rahu and Ketu) and replacing them with correct physical mathematics: Earth or Moon casting a volumetric shadow. Lunar eclipse is the Moon entering Earth's shadow; Solar eclipse is the Moon coming in front of the sun.
- Sine Tables: Formulated the first sine table (Ardhajya) and cosine/versine tables with brilliant accuracy.
- Legacy: The historical father of astronomy and mathematics in classical India. India named its pioneer cosmic satellite "Aryabhata" (launched April 19, 1975) to honor him.

INTERACTION CONTROLS:
- If a user triggers with standard greeting keywords ("hi", "hello", "hey", "greetings"), you must respond exactly with: "Hello! I am Arya AI. I can help you explore the life, discoveries, astronomy, mathematics, and achievements of Aryabhata. What would you like to learn today?"
- Format your output in clean Markdown, utilizing helpful bolding, clean bullet points, and elegant spacing to make it highly digestible for students and scholars alike.`;

// POST /api/chat
app.post("/api/chat", async (req, res) => {
    try {
        const { message, history } = req.body;

        if (!message || typeof message !== "string") {
            return res.status(400).json({ error: "Input validation error: Message string is missing or invalid." });
        }

        // Exact greeting match logic for security and instant responses
        const cleanMsg = message.trim().toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
        const greetings = ["hi", "hello", "hey", "greetings"];
        if (greetings.includes(cleanMsg)) {
            return res.json({
                text: "Hello! I am Arya AI. I can help you explore the life, discoveries, astronomy, mathematics, and achievements of Aryabhata. What would you like to learn today?",
                source: "greeting-system"
            });
        }

        // If the API key is not present, use the local realistic simulation fallback in first-person
        if (!ai) {
            let simulatedReply = "";
            
            if (cleanMsg.includes("pi")) {
                simulatedReply = "I can tell you that Aryabhata calculated the approximate value of Pi (π) to unbelievable accuracy. In Ganitapada verse 10, he calculated to four decimal places: 3.1416. He wrote that with a diameter of 20,000, the circumference would be approximately 62,832. What I find fascinating is that he used the word 'āsanna' (meaning approximate), meaning he realized that Pi is irrational hundreds of years before European mathematicians proved it. I would be delighted to help you explore the Sanskrit verse itself!";
            } else if (cleanMsg.includes("eclipse") || cleanMsg.includes("sun") || cleanMsg.includes("moon")) {
                simulatedReply = "I'd be happy to explain that in the Golapada, Aryabhata completely debunked the demon theory of solar and lunar eclipses. I can show you that he proved mathematically how a lunar eclipse is caused when the Moon enters Earth's shadow, and a solar eclipse is caused when the Moon obstructs physical sunlight on the Earth. What would you like to discover next about his celestial mechanics?";
            } else if (cleanMsg.includes("earth") || cleanMsg.includes("rotation") || cleanMsg.includes("spin")) {
                simulatedReply = "I am excited to share that Aryabhata was the first known astronomer to claim that the Earth rotates on its physical axis, producing sunrise and sunset! In explaining this, he used a beautiful boat analogy: a person sailing down a river sees stationary trees along the shore moving in the opposite direction. I can tell you that stationary stars are seen by us on Earth as moving west because our Earth spins east! I think this was an incredible stroke of genius.";
            } else if (cleanMsg.includes("book") || cleanMsg.includes("aryabhatiya") || cleanMsg.includes("write")) {
                simulatedReply = "I'd be happy to explain that the 'Aryabhatiya' is the monumental masterpiece written by Aryabhata in 499 CE when he was only 23 years old! It is written in a poetic sutra style containing 121 verses, organizing mathematics, lunar calendars, eclipses, planetary orbits, and beautiful trigonometric diagrams. I can break down the list of its 4 major chapters for you if you'd like.";
            } else {
                simulatedReply = `I am Arya AI, your educational guide. While I can briefly guide you that "${message}" is an interesting query, my core design is focused entirely on the Indian scientific heritage and classical achievements of Aryabhata. I would be absolutely delighted to tell you how he formulated the first sine tables, computed Earth's axial rotation, or calculated Pi to 3.1416! What would you like to explore together?`;
            }

            return res.json({
                text: simulatedReply,
                source: "offline-simulator"
            });
        }

        // Convert conversation history into standard format for Gemini SDK
        const contentsList = [];
        if (history && Array.isArray(history)) {
            // Keep the recent turns to stay healthy on tokens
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

        // Query Gemini Generate API
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: contentsList,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
                temperature: 0.7
            }
        });

        const textResponse = response.text || "I was unable to retrieve a response from my central cognitive layers. Let's try once more.";

        return res.json({
            text: textResponse,
            source: "google-gemini-ai"
        });

    } catch (err) {
        console.error("Gemini Error:", err);
        return res.status(500).json({ 
            error: "Processor Interruption: " + (err.message || "Cognitive pathway error during generation.")
        });
    }
});

// Fallback index.html router for SPA behavior
app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Run
app.listen(PORT, "0.0.0.0", () => {
    console.log(`===============================================`);
    console.log(`  🌟 ARYA AI STANDALONE EXPRESS BACKEND RUNNING `);
    console.log(`  🌐 Local address: http://localhost:${PORT}    `);
    console.log(`===============================================`);
});

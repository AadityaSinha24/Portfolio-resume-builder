import express from "express";
import cors from "cors";
import Groq from "groq-sdk";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({ origin: ["http://localhost:5173", "http://localhost:4173"] }));
app.use(express.json());

// ── Groq client ───────────────────────────────────────────────────────────────
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// ── Health check ──────────────────────────────────────────────────────────────
app.get("/", (_req, res) => {
  res.json({ status: "AI Resume Backend running ✓" });
});

// ── POST /api/generate ────────────────────────────────────────────────────────
app.post("/api/generate", async (req, res) => {
  const userData = req.body;

  // Basic validation
  if (!userData || !userData.name || !userData.targetRole) {
    return res.status(400).json({ error: "name and targetRole are required fields." });
  }

  const prompt = `
You are an expert resume writer and career coach.

Take the user's rough personal details below and do the following:
1. Polish every bullet point with strong, quantified action verbs suited to their target role.
2. Write a compelling 2-3 sentence professional summary.
3. Create a punchy one-line headline (title + key value proposition).
4. Return ONLY valid JSON — no markdown, no code fences, no explanation — matching this exact schema:

{
  "name": "string",
  "headline": "string",
  "summary": "string",
  "email": "string",
  "linkedin": "string",
  "github": "string",
  "skills": ["string"],
  "experience": [
    {
      "role": "string",
      "company": "string",
      "duration": "string",
      "bullets": ["string"]
    }
  ],
  "education": [
    {
      "degree": "string",
      "institution": "string",
      "year": "string"
    }
  ],
  "projects": [
    {
      "name": "string",
      "description": "string",
      "tech": ["string"]
    }
  ]
}

Rules:
- skills must be an array of individual skill strings (split comma-separated input).
- experience and projects must each be an array (use empty arrays [] if no data provided).
- education must be an array (use empty array [] if no data provided).
- If a field value is not provided, use an empty string "" or empty array [].
- Do not invent facts — only polish and restructure what the user gave you.

User Data:
${JSON.stringify(userData, null, 2)}
  `.trim();

  try {
    const stream = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [{ role: "user", content: prompt }],
      temperature: 1,
      max_completion_tokens: 2048,
      top_p: 1,
      reasoning_effort: "medium",
      stream: true,
      stop: null,
    });

    // Collect streamed chunks into a single string
    let raw = "";
    for await (const chunk of stream) {
      raw += chunk.choices[0]?.delta?.content || "";
    }

    // Strip markdown code fences if the model wraps output in ```json ... ```
    raw = raw.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();

    const structuredResume = JSON.parse(raw);

    // Ensure arrays exist even if AI omits them
    structuredResume.skills     = structuredResume.skills     || [];
    structuredResume.experience = structuredResume.experience || [];
    structuredResume.education  = structuredResume.education  || [];
    structuredResume.projects   = structuredResume.projects   || [];

    res.json(structuredResume);
  } catch (error) {
    console.error("Groq error:", error.message);
    res.status(500).json({ error: "Failed to generate resume. Check your GROQ_API_KEY and try again." });
  }
});

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅ Backend running → http://localhost:${PORT}`);
  console.log(`   POST http://localhost:${PORT}/api/generate\n`);
});

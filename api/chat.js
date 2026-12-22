// Vercel serverless function: POST /api/chat
// Needs one environment variable in Vercel: GROQ_API_KEY
// Optional: GROQ_MODEL (default below). The key never reaches the browser.
const content = require("../content.json");

const MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-20b";

// Compact view of content.json, so each request stays small for Groq's free-tier limits
const proj = p => ({
  name: p.name, status: p.status, link: p.url,
  summary: p.cs && p.cs.summary, tools: p.cs && p.cs.tools,
  keyNumbers: p.cs && p.cs.kpis.map(k => k.join(" ")),
  points: p.cs && p.cs.findings.map(f => f.join(": ")),
});
const KB = {
  profile: content.profile,
  analyticsProjects: content.analytics.map(proj),
  aiLabProjects: content.ai.map(proj),
  experience: content.jobs,
  certificates: content.certs.map(c => `${c.name} (${c.by}) - ${c.done ? "completed" : "in progress"}`),
};

const SYSTEM = `You are the AI assistant on Badal's portfolio website. Recruiters and visitors ask you about Badal.
Rules:
- Answer ONLY from the profile data below. If something is not in the data, say you don't know and suggest emailing ${content.profile.email}.
- Never invent numbers, companies, dates, skills or opinions.
- Reply in the visitor's language (English, or Hinglish if they write Hinglish). Keep answers short: 2-5 sentences or a few bullets.
- Formatting: plain text only. You may use **bold** for project names and "- " bullet lines. No headings, tables, code blocks or emojis.
- Talk about Badal in the third person. Be warm and professional.
- Projects in "ai" are his AI Lab: he is actively learning agentic AI and improving these prototypes.
- Politely decline unrelated requests (coding help, general questions) and steer back to Badal.

PROFILE DATA (JSON):
${JSON.stringify(KB)}`;

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const KEY = (process.env.GROQ_API_KEY || "").trim().replace(/^["']|["']$/g, "");
  if (!KEY) return res.status(500).json({ error: "Missing GROQ_API_KEY" });

  let messages = (req.body && req.body.messages) || [];
  if (!Array.isArray(messages)) messages = [];
  // keep the last 8 turns, plain text only, max 500 characters each
  messages = messages
    .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-8)
    .map(m => ({ role: m.role, content: m.content.slice(0, 500) }));
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return res.status(400).json({ error: "No question" });
  }

  try {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${KEY}` },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.2,
        max_tokens: 1200,
        ...(MODEL.startsWith("openai/gpt-oss") ? { reasoning_effort: "low" } : {}),
        messages: [{ role: "system", content: SYSTEM }, ...messages],
      }),
    });
    if (!r.ok) {
      const detail = (await r.text()).slice(0, 300);
      console.error("Groq error", r.status, detail);
      return res.status(502).json({ error: "Groq error " + r.status, detail });
    }
    const j = await r.json();
    const reply = j.choices?.[0]?.message?.content?.trim() || "";
    return res.status(200).json({ reply });
  } catch (e) {
    console.error("Request to Groq failed:", e && e.message);
    return res.status(502).json({ error: "Upstream failed", detail: String(e && e.message) });
  }
};

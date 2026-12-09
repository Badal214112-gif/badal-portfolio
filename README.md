# Badal – Portfolio

Live site: https://badal-portfolio-six.vercel.app/

Personal portfolio with two tracks — **Analytics** (case studies) and **AI Lab** (LLM / RAG / agent projects) — plus an AI assistant that answers questions about Badal.

---

## How to update the site (no coding needed)

**All text on the site lives in one file: `content.json`.**
The website and the AI chatbot both read from it, so one edit updates both.

### The 4-step routine
1. Open `content.json` on GitHub and copy all of it.
2. Paste it into any Claude chat (free or Pro) and say what you want, for example:
   > "This is my portfolio's content.json. Add a new certificate: *AWS Cloud Practitioner*, by *AWS*, completed, link: … Give me the full updated file."
3. Back on GitHub, open `content.json` → click the ✏️ pencil → select all → paste the new version → **Commit changes**.
4. Wait 1–2 minutes. Vercel redeploys automatically. Open the site with **Ctrl + Shift + R** to see the change.

> Tip: ask Claude to "check that the JSON is valid" before you paste it. If the JSON is broken, the page shows no projects.

### What lives where in `content.json`
| Section | What it holds |
|---|---|
| `profile` | Name, email, links, education, skills, extra activities (used mostly by the chatbot) |
| `analytics` | Analytics projects. Each has `name`, `meta`, `slug`, `url` and a `cs` case study |
| `ai` | AI Lab projects. Same shape, plus `status` (e.g. "Live") |
| `jobs` | Internships: `role`, `co`, `when`, `pts` (bullet points) |
| `certs` | Certificates: `name`, `by`, `done` (true = completed, false = in progress), `url` |
| `rotate` | Skills that rotate in the hero line ("I work in SQL…") |

### Common changes (what to ask Claude)
- **Certificate finished:** "Change `done` to true for *Building with the Claude API* and set its url to …"
- **New internship/job:** "Add a job at the top of `jobs`: role …, company …, dates …, two bullet points: …"
- **New project:** "Add a project to `analytics` (or `ai`) with a full case study `cs`, in the same shape as the others: title, summary, tools, 4 kpis, problem, data, charts, steps, findings, reco, links. Here are my facts: …"
- **Project without a case study:** leave out `cs` and `slug` — it then links straight to `url`.

### Case-study charts (inside `cs.charts`)
- `{"type":"bars", "title":…, "unit":"%", "rows":[["Label", 12.4, 1], …], "cap":…}` → horizontal bars (third value `1` = highlighted)
- `{"type":"cols", "title":…, "rows":[["Jan", 6.8], …], "cap":…}` → column chart
- `{"type":"waffle", "title":…, "pct":3.82, "cap":…}` → 100-square grid
- `{"type":"flow", "title":…, "rows":[["Step", "What happens", 1], …], "cap":…}` → step-by-step diagram (AI projects)

Only use numbers you can verify from the data or code.

---

## Other files
| File | What it is | Change it when |
|---|---|---|
| `index.html` | Design, layout and animations | You want a new look or section (ask Claude, upload the new file) |
| `api/chat.js` | The AI assistant's server code | Rarely. Model can also be changed without code (see below) |
| `badal.jpg` | Profile photo | New photo — upload with the same name |
| `Badal-Resume.pdf` | Resume behind "Download resume" | New resume — upload with the **same name** |
| `og.png` | Picture shown when the link is shared | New photo or headline |
| `favicon.svg` | Browser tab icon | Rarely |

## AI assistant settings (Vercel → Project → Settings → Environment Variables)
- `GROQ_API_KEY` — your Groq key (required). Never put it in any file.
- `GROQ_MODEL` — optional. Default `openai/gpt-oss-20b`. If Groq retires a model, set a new model name here and **Redeploy**.

If the chatbot says "not reachable": Vercel → Logs → Request Logs → look at the `/api/chat` line. The message tells you the reason (wrong key, model not found, etc.).

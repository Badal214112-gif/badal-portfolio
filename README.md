# Badal – Portfolio

**Live:** https://badal-portfolio-six.vercel.app/

A personal portfolio built around two tracks — **Analytics** case studies and an **AI Lab** of LLM projects — with an AI assistant that answers visitors' questions about my work.

## Highlights
- **Data-driven case studies:** every number on the site was computed from each project's own dataset (Python / Pandas), not copied from slides.
- **AI assistant:** a serverless chat endpoint that grounds a Groq-hosted LLM in my profile data, with input limits and a strict "answer only from data" prompt.
- **Single source of truth:** all content lives in `content.json`; the page and the chatbot both read from it.
- **Hash-routed case-study views** with custom HTML/CSS charts (bars, columns, waffle, flow diagrams) — no chart library.
- Responsive, accessible (keyboard, reduced motion), with SEO, Open Graph and structured data.

## Tech stack
| Layer | Tools |
|---|---|
| Frontend | HTML, CSS, vanilla JavaScript, GSAP (ScrollTrigger) |
| AI assistant | Vercel Serverless Function (Node.js), Groq API (`openai/gpt-oss-20b`) |
| Hosting | Vercel (auto-deploy from GitHub) |
| Analysis behind the case studies | Python, Pandas, SciPy, SQL |

## Structure
```
├── index.html      # layout, styles, animations, case-study renderer
├── content.json    # all site content: profile, projects, case studies, jobs, certificates
├── api/chat.js     # serverless AI assistant (reads content.json)
├── badal.jpg       # profile photo
├── og.png          # social share image
└── favicon.svg
```

## Run locally
```bash
python -m http.server 8000   # then open http://localhost:8000
```
The AI assistant needs Vercel with a `GROQ_API_KEY` environment variable.

## Contact
Badal · [LinkedIn](https://www.linkedin.com/in/badal-b7b136261/) · [GitHub](https://github.com/Badal214112-gif)

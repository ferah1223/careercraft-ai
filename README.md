# CareerCraft AI

**A MiMo-first AI career coach that turns a guided interview into a tailored CV summary, cover letter, fit analysis, and application answer.**

CareerCraft AI is a polished one-page prototype for job seekers who want more than a generic cover letter generator. It guides users through role setup, career discovery, fit analysis, package generation, and refinement.

## Features

- **MiMo-first provider settings** with optional OpenAI fallback
- Local API key input for prototype/demo use
- Target role setup with company, job description, language, and tone
- Guided career interview flow
- AI-style career fit analysis with score cards
- CV summary, cover letter, short application answer, and selling points
- Quick refine actions: more formal, less AI-sounding, shorter
- Copy package and Markdown export flow
- Responsive dark dashboard UI

## Showcase

> Generated showcase assets for repository preview.

![CareerCraft overview](public/screenshots/01-dashboard-overview.jpg)
![Provider settings](public/screenshots/02-provider-settings.jpg)
![Guided interview](public/screenshots/03-guided-interview.jpg)
![Fit analysis](public/screenshots/04-fit-analysis.jpg)
![Career package](public/screenshots/05-career-package.jpg)

## How to run

Open `index.html` directly in a browser:

```bash
xdg-open index.html
```

Or serve it locally:

```bash
python3 -m http.server 5173
```

Then open:

```text
http://localhost:5173
```

## Notes

This is a frontend prototype. API keys are stored only in browser `localStorage` for demo purposes. A production version should route provider calls through a backend/API gateway so keys are never exposed client-side.

## Project positioning

CareerCraft AI demonstrates how an AI model provider can be used as a focused workflow engine: discovery → analysis → generation → refinement → export.

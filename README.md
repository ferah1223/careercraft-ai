# CareerCraft AI

**A MiMo-first AI career coach that turns a guided interview into a tailored application package.**

CareerCraft AI is a polished prototype for job seekers who want more than a generic cover letter generator. It guides the user through role setup, interview prompts, fit analysis, package generation, and final refinement.

## What it does

- Starts with the target role, company, job description, language, and tone
- Uses a guided interview to collect career context step by step
- Produces a fit analysis with strengths, gaps, and keyword coverage
- Generates a CV summary, cover letter, and short application answer
- Lets the user refine the output with quick actions like more formal, less AI-sounding, and shorter
- Supports MiMo as the default provider and OpenAI as the fallback
- Stores demo API keys only in browser `localStorage`

## Why this project exists

Most application tools stop at template filling. CareerCraft AI is built to feel more like a career coach: it asks for context first, analyses the fit second, and only then generates the final copy.

That flow makes the output feel more grounded, more specific, and easier to reuse for real applications.

## Core flow

1. **Target role setup**
   - Role
   - Company
   - Job description
   - Language
   - Tone

2. **Guided interview**
   - Questions about skills, achievements, and motivation
   - One-answer-at-a-time interaction

3. **Fit analysis**
   - Fit score
   - Skill score
   - Keyword coverage
   - Strengths and gaps

4. **Career package**
   - CV summary
   - Cover letter
   - Application answer
   - Selling points

5. **Refinement**
   - More formal
   - Less AI-sounding
   - Shorter
   - Copy and export actions

## Key features

- MiMo default provider
- OpenAI fallback provider
- API key input for prototype/demo use
- Dark dashboard UI with dense but readable layout
- Local settings persistence
- Markdown export flow
- Copy-ready generated text blocks
- Responsive layout for desktop and mobile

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

This is a frontend prototype. API keys are stored only in browser `localStorage` for demo purposes. A production version should route provider calls through a backend or API gateway so keys are never exposed client-side.

## Positioning

CareerCraft AI shows how an AI provider can power a focused workflow instead of a generic chat wrapper: discovery, analysis, generation, refinement, export.

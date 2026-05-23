# CareerCraft AI

**A MiMo-first AI career coach that turns a guided interview into a tailored application package.**

CareerCraft AI is a small full-stack prototype for job seekers who want more than a generic cover letter generator. It guides the user through role setup, interview prompts, fit analysis, package generation, and final refinement.

## What it does

- Starts with the target role, company, job description, language, and tone
- Uses a guided interview to collect career context step by step
- Produces a fit analysis with strengths, gaps, and keyword coverage
- Generates a CV summary, cover letter, and short application answer
- Supports MiMo as the default provider and OpenAI as the fallback
- Uses a backend API proxy so real provider keys stay server-side
- Includes local fallback output if no API key is configured

## Running locally

Clone the repo:

```bash
git clone https://github.com/ferah1223/careercraft-ai.git
cd careercraft-ai
```

Install dependencies:

```bash
npm install
```

Copy the environment template:

```bash
cp .env.example .env
```

Edit `.env` and add your API key:

```env
PORT=5173

MIMO_API_KEY=your_mimo_api_key_here
MIMO_BASE_URL=https://api.mimo.example/v1
MIMO_MODEL=mimo-v2.5

OPENAI_API_KEY=your_openai_api_key_here
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-4o-mini
```

Run the app:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

## How to use the API key

1. Put your real key in `.env`, not inside the frontend code.
2. Use `MIMO_API_KEY` for MiMo.
3. Use `OPENAI_API_KEY` only if you want OpenAI fallback.
4. Start the server with `npm run dev`.
5. Open the app and click **Generate with API**.

If no server-side key is configured, the app still works in fallback/demo mode.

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

## Notes

This version uses a Node/Express backend proxy. That is safer than putting API keys directly in the browser. Do not commit `.env` or real API keys.

## Positioning

CareerCraft AI shows how an AI provider can power a focused workflow instead of a generic chat wrapper: discovery, analysis, generation, refinement, export.

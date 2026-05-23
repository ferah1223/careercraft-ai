import express from 'express'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const app = express()
const port = Number(process.env.PORT || 5173)

app.use(express.json({ limit: '1mb' }))
app.use(express.static(__dirname, { extensions: ['html'] }))

const providers = {
  mimo: {
    label: 'MiMo',
    baseUrl: process.env.MIMO_BASE_URL || 'https://api.mimo.example/v1',
    apiKey: process.env.MIMO_API_KEY || '',
    model: process.env.MIMO_MODEL || 'mimo-v2.5',
  },
  openai: {
    label: 'OpenAI',
    baseUrl: process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1',
    apiKey: process.env.OPENAI_API_KEY || '',
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
  },
}

function buildPrompt(payload) {
  return `You are CareerCraft AI, a concise career coach.
Return JSON with keys: fitSummary, strengths (array), gaps (array), cvSummary, coverLetter, applicationAnswer, sellingPoints (array), keywordSignals (array), nextActions (array).

Target role: ${payload.role}
Company: ${payload.company}
Language: ${payload.language}
Tone: ${payload.tone}
Job description: ${payload.jobDesc}
Answers: ${payload.answers.join(' | ')}
Notes: ${payload.notes.join(' | ')}`
}

function localFallback(payload) {
  const answers = payload.answers.join(' ')
  const strengths = []
  if (/design|ux|figma|wireframe|prototype/i.test(answers)) strengths.push('clear product and UX thinking')
  if (/collaborat|stakeholder|product|engineering/i.test(answers)) strengths.push('cross-functional collaboration')
  if (/lead|own|drive|mentor|coordinate/i.test(answers)) strengths.push('ownership and initiative')
  if (/metric|impact|increase|improve|result/i.test(answers)) strengths.push('outcome-aware communication')
  if (!strengths.length) strengths.push('relevant background and grounded career story')

  return {
    fitSummary: `Good fit for ${payload.role} at ${payload.company}, with room to sharpen proof and keyword match.`,
    strengths,
    gaps: ['Add one measurable result', 'Mention how you work with product or engineering'],
    cvSummary: `Professional ${payload.role.toLowerCase()} with a grounded story, clear collaboration style, and focus on useful outcomes.`,
    coverLetter: `I am excited to apply for ${payload.role} at ${payload.company}. My background aligns with the role through practical execution, collaboration, and a clear product mindset.`,
    applicationAnswer: 'I fit this role because I can combine structured thinking, practical execution, and clear communication.',
    sellingPoints: strengths.slice(0, 3),
    keywordSignals: ['career fit', 'role match', 'tailored application'],
    nextActions: ['Add one concrete metric', 'Tailor the first paragraph to the company', 'Keep the tone confident but natural'],
  }
}

async function callProvider(providerName, payload) {
  const provider = providers[providerName] || providers.mimo
  if (!provider.apiKey) {
    return { provider: provider.label, fallback: true, ...localFallback(payload) }
  }

  const body = {
    model: provider.model,
    messages: [
      { role: 'system', content: 'You are CareerCraft AI. Return strict JSON only.' },
      { role: 'user', content: buildPrompt(payload) },
    ],
    temperature: 0.4,
  }

  const response = await fetch(`${provider.baseUrl.replace(/\/$/, '')}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${provider.apiKey}`,
    },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(`Provider request failed (${response.status}): ${text.slice(0, 300)}`)
  }

  const data = await response.json()
  const content = data?.choices?.[0]?.message?.content || '{}'
  let parsed
  try {
    parsed = JSON.parse(content)
  } catch {
    parsed = localFallback(payload)
  }
  return { provider: provider.label, fallback: false, ...parsed }
}

app.get('/health', (_req, res) => {
  res.json({ ok: true })
})

app.post('/api/generate', async (req, res) => {
  try {
    const payload = req.body || {}
    const provider = payload.provider === 'openai' ? 'openai' : 'mimo'
    const result = await callProvider(provider, {
      role: payload.role || 'Product Designer',
      company: payload.company || 'Company',
      language: payload.language || 'en',
      tone: payload.tone || 'professional',
      jobDesc: payload.jobDesc || '',
      answers: Array.isArray(payload.answers) ? payload.answers : [],
      notes: Array.isArray(payload.notes) ? payload.notes : [],
    })
    res.json(result)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'))
})

app.listen(port, () => {
  console.log(`CareerCraft AI running on http://localhost:${port}`)
})

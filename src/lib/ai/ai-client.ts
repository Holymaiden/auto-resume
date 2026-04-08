import type { ApiProviderType } from '@/types/resume.types'

export interface AIMessage {
  role: 'system' | 'user'
  content: string
}

export interface AIResponse {
  text: string
}

/**
 * Unified AI client that works with both OpenAI and Google Gemini REST APIs.
 * All calls are made directly from the browser using the user's API key.
 */
export async function callAI(
  provider: ApiProviderType,
  apiKey: string,
  messages: AIMessage[],
  options?: { temperature?: number; maxTokens?: number }
): Promise<AIResponse> {
  if (!apiKey.trim()) {
    throw new Error('API key is required. Please add your API key in Settings.')
  }

  const temperature = options?.temperature ?? 0.7
  const maxTokens = options?.maxTokens ?? 2048

  if (provider === 'openai') {
    return callOpenAI(apiKey, messages, temperature, maxTokens)
  } else {
    return callGemini(apiKey, messages, temperature, maxTokens)
  }
}

async function callOpenAI(
  apiKey: string,
  messages: AIMessage[],
  temperature: number,
  maxTokens: number
): Promise<AIResponse> {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages,
      temperature,
      max_tokens: maxTokens
    })
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `OpenAI API error: ${res.status}`)
  }

  const data = await res.json()
  return { text: data.choices?.[0]?.message?.content?.trim() || '' }
}

async function callGemini(
  apiKey: string,
  messages: AIMessage[],
  temperature: number,
  maxTokens: number
): Promise<AIResponse> {
  // Convert messages to Gemini format
  const systemInstruction = messages.find(m => m.role === 'system')?.content || ''
  const userMessages = messages.filter(m => m.role === 'user')

  const contents = userMessages.map(m => ({
    role: 'user' as const,
    parts: [{ text: m.content }]
  }))

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: systemInstruction ? { parts: [{ text: systemInstruction }] } : undefined,
        contents,
        generationConfig: {
          temperature,
          maxOutputTokens: maxTokens
        }
      })
    }
  )

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `Gemini API error: ${res.status}`)
  }

  const data = await res.json()
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || ''
  return { text }
}

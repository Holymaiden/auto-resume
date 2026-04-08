'use client'

import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

import { callAI } from '@/lib/ai/ai-client'
import { ENHANCE_CONTENT_PROMPT, ATS_CHECKER_PROMPT, JOB_MATCH_PROMPT, TRANSLATE_PROMPT } from '@/lib/ai/prompts'
import { useSettingsStore } from '@/stores/settings-store'

function useAIConfig() {
  const apiKey = useSettingsStore(s => s.apiKey)
  const apiProvider = useSettingsStore(s => s.apiProvider)
  return { apiKey, apiProvider }
}

// ─── Enhance Content ─────────────────────────────────────────────

export function useEnhanceContent() {
  const { apiKey, apiProvider } = useAIConfig()

  return useMutation({
    mutationKey: ['ai', 'enhance'],
    mutationFn: async (text: string) => {
      if (!apiKey) throw new Error('API key required')
      const res = await callAI(apiProvider, apiKey, [
        { role: 'system', content: ENHANCE_CONTENT_PROMPT.system },
        { role: 'user', content: ENHANCE_CONTENT_PROMPT.user(text) }
      ])
      return res.text
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Failed to enhance content')
    }
  })
}

// ─── ATS Checker ─────────────────────────────────────────────────

export interface ATSCategory {
  score: number
  feedback: string
}

export interface ATSSuggestion {
  priority: 'high' | 'medium' | 'low'
  text: string
}

export interface ATSResult {
  score: number
  categories: Record<string, ATSCategory>
  suggestions: ATSSuggestion[]
}

export function useATSCheck() {
  const { apiKey, apiProvider } = useAIConfig()

  return useMutation({
    mutationKey: ['ai', 'ats-check'],
    mutationFn: async (resumeJson: string): Promise<ATSResult> => {
      if (!apiKey) throw new Error('API key required')
      const res = await callAI(
        apiProvider,
        apiKey,
        [
          { role: 'system', content: ATS_CHECKER_PROMPT.system },
          { role: 'user', content: ATS_CHECKER_PROMPT.user(resumeJson) }
        ],
        { temperature: 0.3 }
      )
      // Strip markdown code fences if present
      const cleaned = res.text.replace(/```json\n?/g, '').replace(/```\n?/g, '')
      return JSON.parse(cleaned)
    },
    onError: (err: Error) => {
      toast.error(err.message || 'ATS check failed')
    }
  })
}

// ─── Job Match ───────────────────────────────────────────────────

export interface JobMatchSuggestion {
  section: string
  action: string
  current: string
  suggested: string
  reason: string
}

export interface JobMatchResult {
  matchScore: number
  missingKeywords: string[]
  suggestions: JobMatchSuggestion[]
}

export function useJobMatch() {
  const { apiKey, apiProvider } = useAIConfig()

  return useMutation({
    mutationKey: ['ai', 'job-match'],
    mutationFn: async ({
      resumeJson,
      jobDescription
    }: {
      resumeJson: string
      jobDescription: string
    }): Promise<JobMatchResult> => {
      if (!apiKey) throw new Error('API key required')
      const res = await callAI(
        apiProvider,
        apiKey,
        [
          { role: 'system', content: JOB_MATCH_PROMPT.system },
          { role: 'user', content: JOB_MATCH_PROMPT.user(resumeJson, jobDescription) }
        ],
        { temperature: 0.3 }
      )
      const cleaned = res.text.replace(/```json\n?/g, '').replace(/```\n?/g, '')
      return JSON.parse(cleaned)
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Job match analysis failed')
    }
  })
}

// ─── Translate ───────────────────────────────────────────────────

export function useTranslate() {
  const { apiKey, apiProvider } = useAIConfig()

  return useMutation({
    mutationKey: ['ai', 'translate'],
    mutationFn: async ({ resumeJson, targetLanguage }: { resumeJson: string; targetLanguage: string }) => {
      if (!apiKey) throw new Error('API key required')
      const res = await callAI(
        apiProvider,
        apiKey,
        [
          { role: 'system', content: TRANSLATE_PROMPT.system },
          { role: 'user', content: TRANSLATE_PROMPT.user(resumeJson, targetLanguage) }
        ],
        { temperature: 0.3 }
      )
      const cleaned = res.text.replace(/```json\n?/g, '').replace(/```\n?/g, '')
      return JSON.parse(cleaned)
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Translation failed')
    }
  })
}

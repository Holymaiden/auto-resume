'use client'

import React, { useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { Languages, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { useTranslate } from '@/hooks/use-ai'
import { useSettingsStore } from '@/stores/settings-store'
import type { ResumeData } from '@/types/resume.types'

const LANGUAGES = [
  { value: 'English', label: '🇬🇧 English' },
  { value: 'Indonesian', label: '🇮🇩 Indonesian' },
  { value: 'Japanese', label: '🇯🇵 Japanese' },
  { value: 'Korean', label: '🇰🇷 Korean' },
  { value: 'Chinese (Simplified)', label: '🇨🇳 Chinese (Simplified)' },
  { value: 'Spanish', label: '🇪🇸 Spanish' },
  { value: 'German', label: '🇩🇪 German' },
  { value: 'French', label: '🇫🇷 French' },
  { value: 'Arabic', label: '🇸🇦 Arabic' },
  { value: 'Portuguese', label: '🇧🇷 Portuguese' },
  { value: 'Hindi', label: '🇮🇳 Hindi' }
]

export function TranslateDialog() {
  const [open, setOpen] = useState(false)
  const [targetLang, setTargetLang] = useState('English')
  const { watch, setValue } = useFormContext<ResumeData>()
  const hasApiKey = useSettingsStore(s => s.hasApiKey)
  const setSettingsOpen = useSettingsStore(s => s.setIsSettingsOpen)
  const mutation = useTranslate()

  const handleTranslate = async () => {
    if (!hasApiKey()) {
      toast.error('Please add your API key first')
      setSettingsOpen(true)
      return
    }

    const data = watch()
    const payload = {
      personalInfo: data.personalInfo,
      summary: data.summary,
      experience: data.experience.map(e => ({
        position: e.position,
        company: e.company,
        location: e.location,
        bullets: e.bullets
      })),
      education: data.education.map(e => ({
        degree: e.degree,
        field: e.field,
        institution: e.institution,
        description: e.description
      })),
      skills: data.skills.map(s => ({ name: s.name }))
    }

    const result = await mutation.mutateAsync({
      resumeJson: JSON.stringify(payload, null, 2),
      targetLanguage: targetLang
    })

    // Apply translations
    if (result.personalInfo) {
      if (result.personalInfo.fullName) setValue('personalInfo.fullName', result.personalInfo.fullName)
      if (result.personalInfo.title) setValue('personalInfo.title', result.personalInfo.title)
    }
    if (result.summary) setValue('summary', result.summary)

    if (result.experience) {
      const currentExp = watch('experience')
      const updatedExp = currentExp.map((exp: ResumeData['experience'][number], i: number) => {
        const translated = result.experience[i]
        if (!translated) return exp
        return {
          ...exp,
          position: translated.position || exp.position,
          company: translated.company || exp.company,
          location: translated.location || exp.location,
          bullets: translated.bullets || exp.bullets
        }
      })
      setValue('experience', updatedExp)
    }

    if (result.education) {
      const currentEdu = watch('education')
      const updatedEdu = currentEdu.map((edu: ResumeData['education'][number], i: number) => {
        const translated = result.education[i]
        if (!translated) return edu
        return {
          ...edu,
          degree: translated.degree || edu.degree,
          field: translated.field || edu.field,
          institution: translated.institution || edu.institution,
          description: translated.description || edu.description
        }
      })
      setValue('education', updatedEdu)
    }

    if (result.skills) {
      const currentSkills = watch('skills')
      const updatedSkills = currentSkills.map((skill: ResumeData['skills'][number], i: number) => {
        const translated = result.skills[i]
        if (!translated) return skill
        return { ...skill, name: translated.name || skill.name }
      })
      setValue('skills', updatedSkills)
    }

    toast.success(`Resume translated to ${targetLang}!`)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant='outline' size='sm' className='gap-1.5'>
          <Languages className='h-3.5 w-3.5' />
          Translate
        </Button>
      </DialogTrigger>
      <DialogContent className='max-w-sm'>
        <DialogHeader>
          <DialogTitle className='flex items-center gap-2'>
            <Languages className='h-5 w-5 text-violet-400' />
            Translate Resume
          </DialogTitle>
          <DialogDescription>Translate all text content to another language</DialogDescription>
        </DialogHeader>

        <div className='space-y-4'>
          <div className='space-y-2'>
            <label className='text-sm font-medium'>Target Language</label>
            <Select value={targetLang} onValueChange={setTargetLang}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES.map(lang => (
                  <SelectItem key={lang.value} value={lang.value}>
                    {lang.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <p className='text-xs text-muted-foreground'>
            This will translate your name, title, summary, experience, education, and skills. Company names and
            institution names will be preserved in their original form.
          </p>

          <Button onClick={handleTranslate} disabled={mutation.isPending} className='w-full gap-2'>
            {mutation.isPending ? (
              <>
                <Loader2 className='h-4 w-4 animate-spin' />
                Translating...
              </>
            ) : (
              <>
                <Languages className='h-4 w-4' />
                Translate to {targetLang}
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

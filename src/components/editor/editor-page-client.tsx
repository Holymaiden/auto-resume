'use client'

import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, Save } from 'lucide-react'
import { toast } from 'sonner'

import { AppHeader } from '@/components/layout/app-header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { PersonalInfoSection } from '@/components/editor/form-builder/personal-info-section'
import { SummarySection } from '@/components/editor/form-builder/summary-section'
import { ExperienceSection } from '@/components/editor/form-builder/experience-section'
import { EducationSection } from '@/components/editor/form-builder/education-section'
import { SkillsSection } from '@/components/editor/form-builder/skills-section'
import { ResumePreview } from '@/components/editor/preview/resume-preview'
import { ExportMenu } from '@/components/editor/export-menu'
import { ATSCheckerPanel } from '@/components/ai/ats-checker-panel'
import { JobMatchPanel } from '@/components/ai/job-match-panel'
import { TranslateDialog } from '@/components/ai/translate-dialog'
import { useResumeStore } from '@/stores/resume-store'
import { resumeDataSchema } from '@/schemas/resume.schema'
import type { ResumeData, TemplateType, FontSizeType } from '@/types/resume.types'

interface EditorPageClientProps {
  resumeId: string
}

export function EditorPageClient({ resumeId }: EditorPageClientProps) {
  const router = useRouter()
  const previewRef = useRef<HTMLDivElement>(null)
  const { resumes, updateResume, isHydrated } = useResumeStore()

  const resume = useMemo(() => resumes.find(r => r.id === resumeId), [resumes, resumeId])

  const methods = useForm<ResumeData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(resumeDataSchema) as any,
    defaultValues: resume || undefined,
    mode: 'onChange'
  })

  const { watch, reset, setValue } = methods
  // eslint-disable-next-line react-hooks/incompatible-library
  const watchedData = watch()

  // Reset form when resume data loads
  useEffect(() => {
    if (resume && isHydrated) {
      reset(resume)
    }
  }, [resume?.id, isHydrated]) // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-save debounce
  useEffect(() => {
    if (!isHydrated || !resume) return

    const timeout = setTimeout(() => {
      updateResume(resumeId, watchedData)
    }, 1000) // Debounce 1s

    return () => clearTimeout(timeout)
  }, [JSON.stringify(watchedData)]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleSave = useCallback(() => {
    updateResume(resumeId, watchedData)
    toast.success('Resume saved')
  }, [updateResume, resumeId, watchedData])

  const handleTemplateChange = useCallback(
    (template: TemplateType) => {
      setValue('template', template)
    },
    [setValue]
  )

  const handleFontFamilyChange = useCallback(
    (fontFamily: string) => {
      setValue('fontFamily', fontFamily)
    },
    [setValue]
  )

  const handleFontSizeChange = useCallback(
    (fontSize: FontSizeType) => {
      setValue('fontSize', fontSize)
    },
    [setValue]
  )

  // Loading state
  if (!isHydrated) {
    return (
      <div className='flex min-h-screen flex-col'>
        <AppHeader />
        <div className='flex-1 flex items-center justify-center'>
          <div className='flex flex-col items-center gap-3'>
            <div className='h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent' />
            <p className='text-sm text-muted-foreground'>Loading editor...</p>
          </div>
        </div>
      </div>
    )
  }

  // Not found
  if (!resume) {
    return (
      <div className='flex min-h-screen flex-col'>
        <AppHeader />
        <div className='flex-1 flex flex-col items-center justify-center gap-4'>
          <p className='text-lg text-muted-foreground'>Resume not found</p>
          <Button onClick={() => router.push('/')} variant='outline'>
            <ArrowLeft className='h-4 w-4 mr-2' />
            Back to Dashboard
          </Button>
        </div>
      </div>
    )
  }

  return (
    <FormProvider {...methods}>
      <div className='flex min-h-screen flex-col'>
        <AppHeader />

        <div className='flex items-center justify-between px-4 py-2 border-b border-border bg-background shrink-0'>
          <div className='flex items-center gap-3'>
            <Button variant='ghost' size='sm' onClick={() => router.push('/')} className='gap-1.5'>
              <ArrowLeft className='h-3.5 w-3.5' />
              Back
            </Button>
            <div className='h-5 w-px bg-border' />
            <Input
              className='h-8 w-62.5 text-sm font-medium border-none bg-transparent shadow-none focus-visible:ring-0 focus-visible:bg-muted/50 rounded px-2'
              value={watchedData.title}
              onChange={e => setValue('title', e.target.value)}
              placeholder='Resume title'
            />
          </div>
          <div className='flex items-center gap-2'>
            <ATSCheckerPanel />
            <JobMatchPanel />
            <TranslateDialog />

            <Separator orientation='vertical' className='h-5' />

            <ExportMenu previewRef={previewRef} data={watchedData} />

            <Button size='sm' onClick={handleSave} className='gap-1.5'>
              <Save className='h-3.5 w-3.5' />
              Save
            </Button>
          </div>
        </div>

        <div className='flex-1 flex overflow-hidden'>
          <div className='w-105 min-w-95 border-r border-border flex flex-col bg-background'>
            <ScrollArea className='flex-1'>
              <div className='p-4'>
                <Accordion
                  type='multiple'
                  defaultValue={['personal-info', 'summary', 'experience', 'education', 'skills']}
                >
                  <AccordionItem value='personal-info'>
                    <AccordionTrigger className='text-sm font-semibold'>👤 Personal Information</AccordionTrigger>
                    <AccordionContent>
                      <PersonalInfoSection />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value='summary'>
                    <AccordionTrigger className='text-sm font-semibold'>📝 Professional Summary</AccordionTrigger>
                    <AccordionContent>
                      <SummarySection />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value='experience'>
                    <AccordionTrigger className='text-sm font-semibold'>💼 Work Experience</AccordionTrigger>
                    <AccordionContent>
                      <ExperienceSection />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value='education'>
                    <AccordionTrigger className='text-sm font-semibold'>🎓 Education</AccordionTrigger>
                    <AccordionContent>
                      <EducationSection />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value='skills'>
                    <AccordionTrigger className='text-sm font-semibold'>🛠️ Skills</AccordionTrigger>
                    <AccordionContent>
                      <SkillsSection />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </ScrollArea>
          </div>

          <div className='flex-1 min-w-0'>
            <ResumePreview
              previewRef={previewRef}
              data={watchedData}
              template={watchedData.template || 'modern'}
              onTemplateChange={handleTemplateChange}
              onFontFamilyChange={handleFontFamilyChange}
              onFontSizeChange={handleFontSizeChange}
            />
          </div>
        </div>
      </div>
    </FormProvider>
  )
}

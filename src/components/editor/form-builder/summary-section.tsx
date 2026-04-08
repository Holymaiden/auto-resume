'use client'

import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { ResumeData } from '@/types/resume.types'

export function SummarySection() {
  const { register, watch } = useFormContext<ResumeData>()
  const summary = watch('summary') || ''

  return (
    <div className='space-y-2'>
      <div className='flex items-center justify-between'>
        <Label htmlFor='summary' className='text-xs'>
          Professional Summary
        </Label>
        <span className='text-[11px] text-muted-foreground'>{summary.length}/2000</span>
      </div>
      <Textarea
        id='summary'
        placeholder='A brief professional summary highlighting your key achievements and career objectives...'
        className='min-h-30 text-sm leading-relaxed'
        maxLength={2000}
        {...register('summary')}
      />
      <p className='text-[11px] text-muted-foreground'>
        Tip: Keep it concise (2-4 sentences). Highlight your top skills and years of experience.
      </p>
    </div>
  )
}

'use client'

import React from 'react'
import { useFormContext } from 'react-hook-form'
import { Briefcase, Globe, Mail, MapPin, Phone, User } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { ResumeData } from '@/types/resume.types'

export function PersonalInfoSection() {
  const {
    register,
    formState: { errors }
  } = useFormContext<ResumeData>()

  const fields = [
    { name: 'personalInfo.fullName' as const, label: 'Full Name', placeholder: 'John Doe', icon: User, required: true },
    {
      name: 'personalInfo.title' as const,
      label: 'Job Title',
      placeholder: 'Senior Software Engineer',
      icon: Briefcase
    },
    { name: 'personalInfo.email' as const, label: 'Email', placeholder: 'john@example.com', icon: Mail, type: 'email' },
    { name: 'personalInfo.phone' as const, label: 'Phone', placeholder: '+1 (555) 123-4567', icon: Phone, type: 'tel' },
    { name: 'personalInfo.location' as const, label: 'Location', placeholder: 'San Francisco, CA', icon: MapPin },
    {
      name: 'personalInfo.website' as const,
      label: 'Website',
      placeholder: 'https://johndoe.com',
      icon: Globe,
      type: 'url'
    },
    { name: 'personalInfo.linkedin' as const, label: 'LinkedIn', placeholder: 'linkedin.com/in/johndoe', icon: Globe }
  ]

  return (
    <div className='space-y-3'>
      {fields.map(field => {
        const Icon = field.icon
        const fieldPath = field.name.split('.') as [keyof ResumeData, string]
        const error = (errors as Record<string, Record<string, { message?: string }>>)[fieldPath[0]]?.[fieldPath[1]]

        return (
          <div key={field.name} className='space-y-1'>
            <Label htmlFor={field.name} className='text-xs flex items-center gap-1.5'>
              <Icon className='h-3 w-3 text-muted-foreground' />
              {field.label}
              {field.required && <span className='text-destructive'>*</span>}
            </Label>
            <Input
              id={field.name}
              type={field.type || 'text'}
              placeholder={field.placeholder}
              className='h-8 text-sm'
              {...register(field.name)}
            />
            {error && <p className='text-[11px] text-destructive'>{error.message}</p>}
          </div>
        )
      })}
    </div>
  )
}

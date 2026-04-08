'use client'

import React, { useEffect } from 'react'
import { Toaster } from 'sonner'

import { TooltipProvider } from '@/components/ui/tooltip'
import { SettingsModal } from '@/components/settings/settings-modal'
import { useResumeStore } from '@/stores/resume-store'
import { useSettingsStore } from '@/stores/settings-store'

export function Providers({ children }: { children: React.ReactNode }) {
  const hydrateResumes = useResumeStore(s => s.hydrate)
  const hydrateSettings = useSettingsStore(s => s.hydrate)

  useEffect(() => {
    hydrateResumes()
    hydrateSettings()
  }, [hydrateResumes, hydrateSettings])

  return (
    <TooltipProvider delayDuration={300}>
      {children}
      <SettingsModal />
      <Toaster
        theme='dark'
        position='bottom-right'
        toastOptions={{
          className: 'border-border bg-card text-card-foreground'
        }}
        richColors
        closeButton
      />
    </TooltipProvider>
  )
}

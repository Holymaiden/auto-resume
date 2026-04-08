'use client'

import React, { useEffect, useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'

import { TooltipProvider } from '@/components/ui/tooltip'
import { SettingsModal } from '@/components/settings/settings-modal'
import { useResumeStore } from '@/stores/resume-store'
import { useSettingsStore } from '@/stores/settings-store'

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          mutations: { retry: 1 },
          queries: { staleTime: 5 * 60 * 1000 }
        }
      })
  )

  const hydrateResumes = useResumeStore(s => s.hydrate)
  const hydrateSettings = useSettingsStore(s => s.hydrate)

  useEffect(() => {
    hydrateResumes()
    hydrateSettings()
  }, [hydrateResumes, hydrateSettings])

  return (
    <QueryClientProvider client={queryClient}>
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
    </QueryClientProvider>
  )
}

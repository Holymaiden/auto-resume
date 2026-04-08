'use client'

import React from 'react'
import Link from 'next/link'
import { FileText, KeyRound, Settings } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useSettingsStore } from '@/stores/settings-store'

export function AppHeader() {
  const { setIsSettingsOpen, hasApiKey } = useSettingsStore()

  return (
    <header className='sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-xl'>
      <div className='flex h-14 items-center justify-between px-6'>
        <Link href='/' className='flex items-center gap-2.5 group'>
          <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors'>
            <FileText className='h-4 w-4 text-primary' />
          </div>
          <span className='text-lg font-semibold tracking-tight'>
            Auto<span className='text-primary'>Resume</span>
          </span>
        </Link>

        <div className='flex items-center gap-2'>
          {hasApiKey() ? (
            <Badge variant='success' className='gap-1 hidden sm:flex'>
              <KeyRound className='h-3 w-3' />
              AI Active
            </Badge>
          ) : (
            <Badge variant='outline' className='gap-1 text-muted-foreground hidden sm:flex'>
              <KeyRound className='h-3 w-3' />
              No API Key
            </Badge>
          )}

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant='ghost' size='icon' onClick={() => setIsSettingsOpen(true)} id='settings-button'>
                <Settings className='h-4 w-4' />
                <span className='sr-only'>Settings</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Settings</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </header>
  )
}

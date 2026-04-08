'use client'

import React, { useCallback, useState } from 'react'
import { Eye, EyeOff, KeyRound, Shield } from 'lucide-react'
import { toast } from 'sonner'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { useSettingsStore } from '@/stores/settings-store'
import type { ApiProviderType } from '@/types/resume.types'

export function SettingsModal() {
  const { apiKey, apiProvider, isSettingsOpen, setApiKey, setApiProvider, setIsSettingsOpen, hasApiKey } =
    useSettingsStore()

  const [localKey, setLocalKey] = useState(apiKey)
  const [showKey, setShowKey] = useState(false)

  React.useEffect(() => {
    if (isSettingsOpen) {
      setLocalKey(apiKey)
    }
  }, [isSettingsOpen, apiKey])

  const handleSave = useCallback(() => {
    setApiKey(localKey.trim())
    toast.success('Settings saved', {
      description: localKey.trim() ? 'API key has been stored securely in your browser.' : 'API key cleared.'
    })
    setIsSettingsOpen(false)
  }, [localKey, setApiKey, setIsSettingsOpen])

  const handleProviderChange = useCallback(
    (value: string) => {
      setApiProvider(value as ApiProviderType)
    },
    [setApiProvider]
  )

  return (
    <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <DialogTitle className='flex items-center gap-2'>
            <KeyRound className='h-5 w-5 text-primary' />
            Settings
          </DialogTitle>
          <DialogDescription>Configure your AI provider and API key to unlock AI-powered features.</DialogDescription>
        </DialogHeader>

        <div className='space-y-6 pt-2'>
          <div className='space-y-2'>
            <Label htmlFor='settings-provider'>AI Provider</Label>
            <Select value={apiProvider} onValueChange={handleProviderChange}>
              <SelectTrigger id='settings-provider'>
                <SelectValue placeholder='Select provider' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='openai'>OpenAI (GPT)</SelectItem>
                <SelectItem value='gemini'>Google Gemini</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className='space-y-2'>
            <div className='flex items-center justify-between'>
              <Label htmlFor='settings-api-key'>API Key</Label>
              {hasApiKey() && <Badge variant='success'>Active</Badge>}
            </div>
            <div className='relative'>
              <Input
                id='settings-api-key'
                type={showKey ? 'text' : 'password'}
                value={localKey}
                onChange={e => setLocalKey(e.target.value)}
                placeholder={apiProvider === 'openai' ? 'sk-...' : 'AIza...'}
                className='pr-10'
              />
              <button
                type='button'
                onClick={() => setShowKey(!showKey)}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer'
                aria-label={showKey ? 'Hide API key' : 'Show API key'}
              >
                {showKey ? <EyeOff className='h-4 w-4' /> : <Eye className='h-4 w-4' />}
              </button>
            </div>
            <p className='text-xs text-muted-foreground'>
              Your key is stored only in your browser&apos;s local storage. It never leaves your device.
            </p>
          </div>

          <Separator />

          <div className='flex items-start gap-3 rounded-lg bg-muted/50 p-3'>
            <Shield className='h-5 w-5 text-primary mt-0.5 shrink-0' />
            <div className='text-xs text-muted-foreground'>
              <p className='font-medium text-foreground mb-1'>Privacy First</p>
              <p>
                All data is processed locally and stored in your browser. API calls are made directly from your browser
                to the AI provider.
              </p>
            </div>
          </div>

          <div className='flex justify-end gap-2'>
            <Button variant='outline' onClick={() => setIsSettingsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save Settings</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

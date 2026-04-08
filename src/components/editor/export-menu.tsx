'use client'

import React, { useState } from 'react'
import { Download, FileText, FileType, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { exportToPdf } from '@/lib/export-pdf'
import { exportToDocx } from '@/lib/export-docx'
import type { ResumeData } from '@/types/resume.types'

interface ExportMenuProps {
  previewRef: React.RefObject<HTMLDivElement | null>
  data: ResumeData
}

export function ExportMenu({ previewRef, data }: ExportMenuProps) {
  const [exporting, setExporting] = useState<'pdf' | 'docx' | null>(null)

  const handlePdfExport = async () => {
    if (!previewRef.current) {
      toast.error('Preview not ready')
      return
    }
    setExporting('pdf')
    try {
      await exportToPdf(previewRef.current, `${data.title || 'resume'}.pdf`)
      toast.success('PDF exported successfully!')
    } catch (error) {
      console.error('PDF export error:', error)
      toast.error('Failed to export PDF')
    } finally {
      setExporting(null)
    }
  }

  const handleDocxExport = async () => {
    setExporting('docx')
    try {
      await exportToDocx(data, `${data.title || 'resume'}.docx`)
      toast.success('DOCX exported successfully!')
    } catch (error) {
      console.error('DOCX export error:', error)
      toast.error('Failed to export DOCX')
    } finally {
      setExporting(null)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size='sm' variant='outline' className='gap-1.5' disabled={!!exporting}>
          {exporting ? <Loader2 className='h-3.5 w-3.5 animate-spin' /> : <Download className='h-3.5 w-3.5' />}
          Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuItem onClick={handlePdfExport} disabled={!!exporting}>
          <FileText className='h-4 w-4 mr-2' />
          Export as PDF
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleDocxExport} disabled={!!exporting}>
          <FileType className='h-4 w-4 mr-2' />
          Export as DOCX
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

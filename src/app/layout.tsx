import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

import { Providers } from '@/components/layout/providers'

import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'Auto Resume — AI-Powered CV Builder',
  description:
    'Build professional resumes with AI assistance. Real-time preview, multiple templates, ATS optimization, and more — all running in your browser.',
  keywords: ['resume', 'CV', 'builder', 'AI', 'ATS', 'job application']
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' className={`${inter.variable} dark`} suppressHydrationWarning>
      <head>
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='anonymous' />
      </head>
      <body className='min-h-screen bg-background font-sans antialiased'>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Gmail Auto Responder',
  description: 'AI-powered Gmail response generator',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

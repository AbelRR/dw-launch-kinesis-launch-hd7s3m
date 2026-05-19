import './globals.css'
import type { Metadata, Viewport } from 'next'

export const metadata: Metadata = {
  title: 'Kinesis Launch',
  description: 'Kinesis Launch',
}

export const viewport: Viewport = {
  themeColor: '#0a7f4f',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

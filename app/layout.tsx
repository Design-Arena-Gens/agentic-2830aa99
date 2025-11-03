import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '3D Mystery Case Opening',
  description: 'Open cases to reveal amazing rewards with stunning 3D graphics',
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

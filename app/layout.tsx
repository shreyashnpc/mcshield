import type { Metadata } from 'next'
import { Inter, Kalam } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/contexts/AuthContext'

const inter = Inter({ subsets: ['latin'] })
const kalam = Kalam({ 
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-kalam'
})

export const metadata: Metadata = {
  title: 'MCShield - Advanced Minecraft Server Protection',
  description: 'Protect your Minecraft server with advanced DDoS protection, bot filtering, and real-time analytics. Built for performance and reliability.',
  keywords: 'minecraft, server protection, ddos protection, bot filtering, minecraft security',
  authors: [{ name: 'MCShield Team' }],
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${kalam.variable}`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}

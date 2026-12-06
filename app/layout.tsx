import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/Navbar'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MADRAC STUDIOS | Herramientas creativas con IA',
  description:
    'Madrac Studios: productos creativos impulsados por IA. Conoce Madrac-Subs, Madrac-Wars y Tio-Magico.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.className} h-full antialiased`}>
      <body className="min-h-full bg-[#0a0a0a] text-zinc-100">
        <Navbar />
        {children}
      </body>
    </html>
  )
}

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MADRAC-SUBS | Transcripción y Traducción con IA',
  description:
    'Transcripción, traducción y edición de video con IA. Descarga la app para Windows o Linux.',
}

export default function MadracSubsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

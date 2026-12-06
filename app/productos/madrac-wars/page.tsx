import type { Metadata } from 'next'
import { ProductDownloadPage } from '@/components/ProductDownloadPage'

export const metadata: Metadata = {
  title: 'MADRAC-WARS | Madrac Studios',
  description: 'Madrac-Wars, un proyecto de Madrac Studios. Próximamente.',
}

export default function MadracWarsPage() {
  return (
    <ProductDownloadPage
      name="MADRAC-WARS"
      tagline="Un nuevo proyecto de Madrac Studios. Próximamente más información."
      downloads={[
        { label: 'Descargar (próximamente)', href: 'about:blank', platform: 'Windows' },
      ]}
    />
  )
}

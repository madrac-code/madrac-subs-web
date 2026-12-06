import type { Metadata } from 'next'
import { ProductDownloadPage } from '@/components/ProductDownloadPage'

export const metadata: Metadata = {
  title: 'TIO-MAGICO | Madrac Studios',
  description: 'Tio-Magico, un proyecto de Madrac Studios. Próximamente.',
}

export default function TioMagicoPage() {
  return (
    <ProductDownloadPage
      name="TIO-MAGICO"
      tagline="Un nuevo proyecto de Madrac Studios. Próximamente más información."
      downloads={[
        { label: 'Descargar (próximamente)', href: 'about:blank', platform: 'Other' },
      ]}
    />
  )
}

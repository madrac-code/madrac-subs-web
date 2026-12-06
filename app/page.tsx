import Link from 'next/link'
import { STUDIO_NAME } from '@/lib/constants'

const PRODUCTS = [
  {
    name: 'Madrac-Subs',
    description:
      'Transcripción, traducción, edición y doblaje de video con IA. Descarga la app para Windows o Linux.',
    href: '/productos/madrac-subs',
    badge: 'Disponible',
    accent: 'border-zinc-700 hover:border-zinc-500',
  },
  {
    name: 'Madrac-Wars',
    description:
      'Un nuevo proyecto de Madrac Studios. Muy pronto más detalles.',
    href: '/productos/madrac-wars',
    badge: 'Próximamente',
    accent: 'border-zinc-800 hover:border-zinc-600',
  },
  {
    name: 'Tio-Magico',
    description:
      'Un nuevo proyecto de Madrac Studios. Muy pronto más detalles.',
    href: '/productos/tio-magico',
    badge: 'Próximamente',
    accent: 'border-zinc-800 hover:border-zinc-600',
  },
]

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col pt-14 sm:pt-16">
      <section className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.2em] text-zinc-500 uppercase mb-4">
              <span className="text-white">M</span>ostly{' '}
              <span className="text-white">A</span>gent{' '}
              <span className="text-white">D</span>riven{' '}
              <span className="text-white">R</span>ookie{' '}
              <span className="text-white">A</span>ssisted{' '}
              <span className="text-white">C</span>oding
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
              &quot;Creamos&quot; herramientas
              <span className="text-zinc-400"> con IA.</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
              &quot;Somos&quot; un estudio enfocado en construir productos creativos y útiles, impulsados por inteligencia artificial.
            </p>
          </div>

          <div className="mt-14 sm:mt-18">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="text-xl sm:text-2xl font-semibold text-white">Productos</h2>
              <span className="text-sm text-zinc-500">{PRODUCTS.length} productos</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PRODUCTS.map((product) => (
                <Link
                  key={product.href}
                  href={product.href}
                  className={`group rounded-2xl border bg-zinc-900/40 p-6 sm:p-7 transition-colors ${product.accent}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold text-white group-hover:text-zinc-100">
                      {product.name}
                    </h3>
                    <span className="shrink-0 rounded-full border border-zinc-700 bg-zinc-800/70 px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                      {product.badge}
                    </span>
                  </div>
                  <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-zinc-200">
                    Ver producto
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800 bg-[#080808]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <p className="text-base font-bold tracking-tight text-white">{STUDIO_NAME}</p>
              <p className="mt-3 text-sm text-zinc-500 leading-relaxed max-w-xs">
                Herramientas creativas impulsadas por inteligencia artificial.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-zinc-200">Productos</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-500">
                <li><Link href="/productos/madrac-subs" className="hover:text-zinc-300 transition-colors">Madrac-Subs</Link></li>
                <li><Link href="/productos/madrac-wars" className="hover:text-zinc-300 transition-colors">Madrac-Wars</Link></li>
                <li><Link href="/productos/tio-magico" className="hover:text-zinc-300 transition-colors">Tio-Magico</Link></li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-zinc-200">Soporte</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-500">
                <li><a href="mailto:soporte@madracstudios.com" className="hover:text-zinc-300 transition-colors">Soporte técnico</a></li>
                <li><a href="mailto:contacto@madracstudios.com" className="hover:text-zinc-300 transition-colors">Contáctanos</a></li>
                <li><a href="#" className="hover:text-zinc-300 transition-colors">Preguntas frecuentes</a></li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-zinc-200">Legal</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-zinc-300 transition-colors">Términos de uso</a></li>
                <li><a href="#" className="hover:text-zinc-300 transition-colors">Política de privacidad</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-zinc-600">
            <p>&copy; {new Date().getFullYear()} {STUDIO_NAME}. Todos los derechos reservados.</p>
            <p>Hecho con IA.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}


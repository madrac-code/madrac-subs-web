'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { RotatingWord } from '@/components/RotatingWord'
import { STUDIO_NAME } from '@/lib/constants'
import {
  LOCALES,
  LOCALE_COOKIE,
  getHomeDictionary,
  type Locale,
  type ProductKey,
} from '@/lib/i18n/home'

const PRODUCTS: Array<{ key: ProductKey; name: string; href: string; accent: string }> = [
  {
    key: 'madrac-subs',
    name: 'Madrac-Subs',
    href: '/productos/madrac-subs',
    accent: 'border-zinc-700 hover:border-zinc-500',
  },
  {
    key: 'madrac-wars',
    name: 'Madrac-Wars',
    href: '/productos/madrac-wars',
    accent: 'border-zinc-800 hover:border-zinc-600',
  },
  {
    key: 'tio-magico',
    name: 'Tio-Magico',
    href: '/productos/tio-magico',
    accent: 'border-zinc-800 hover:border-zinc-600',
  },
]

export function HomeLanding({ locale: initialLocale }: { locale: Locale }) {
  const [locale, setLocale] = useState<Locale>(initialLocale)
  const t = getHomeDictionary(locale)

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  function changeLocale(next: Locale) {
    setLocale(next)
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`
  }

  return (
    <main className="min-h-screen flex flex-col pt-14 sm:pt-16">
      <section className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-20 sm:pt-20 sm:pb-28">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-zinc-500 mb-4">
              <span className="text-white">M</span>ostly{' '}
              <span className="text-white">A</span>gent{' '}
              <span className="text-white">D</span>riven{' '}
              <span className="text-white">R</span>ookie{' '}
              <span className="text-white">A</span>ssisted{' '}
              <span className="text-white">C</span>oding
            </p>
            <h1 className="text-[clamp(1.25rem,5.8vw,3.75rem)] font-bold tracking-tight text-white leading-tight whitespace-nowrap">
              <span className="sr-only">{t.hero.accessible}</span>
              <span aria-hidden="true">
                {t.hero.prefix}{' '}
                <RotatingWord key={locale} words={t.hero.words} />
                <span className="text-zinc-400"> {t.hero.suffix}</span>
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
              {t.hero.description}
            </p>
          </div>

          <div className="mt-14 sm:mt-18">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="text-xl sm:text-2xl font-semibold text-white">{t.products.title}</h2>
              <span className="text-sm text-zinc-500">{t.products.count}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PRODUCTS.map((product) => {
                const item = t.products.items[product.key]
                return (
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
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-zinc-200">
                      {t.products.cta}
                      <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    </div>
                  </Link>
                )
              })}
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
                {t.footer.tagline}
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-zinc-200">{t.footer.products}</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-500">
                {PRODUCTS.map((product) => (
                  <li key={product.href}>
                    <Link href={product.href} className="hover:text-zinc-300 transition-colors">
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-zinc-200">{t.footer.support}</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-500">
                <li>
                  <a href="mailto:soporte@madracstudios.com" className="hover:text-zinc-300 transition-colors">
                    {t.footer.supportLinks.support}
                  </a>
                </li>
                <li>
                  <a href="mailto:contacto@madracstudios.com" className="hover:text-zinc-300 transition-colors">
                    {t.footer.supportLinks.contact}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-zinc-300 transition-colors">
                    {t.footer.supportLinks.faq}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-zinc-200">{t.footer.legal}</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-500">
                <li>
                  <a href="#" className="hover:text-zinc-300 transition-colors">
                    {t.footer.legalLinks.terms}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-zinc-300 transition-colors">
                    {t.footer.legalLinks.privacy}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-zinc-600">
            <p>
              &copy; {new Date().getFullYear()} {STUDIO_NAME}. {t.footer.rights}
            </p>
            <div className="flex items-center gap-4">
              <span className="max-sm:hidden">{t.footer.madeWith}</span>
              <label className="inline-flex items-center">
                <span className="sr-only">{t.footer.language}</span>
                <select
                  value={locale}
                  onChange={(event) => changeLocale(event.target.value as Locale)}
                  aria-label={t.footer.language}
                  className="rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-300 outline-none transition-colors hover:border-zinc-700 focus:border-zinc-600"
                >
                  {LOCALES.map((entry) => (
                    <option key={entry.code} value={entry.code}>
                      {entry.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

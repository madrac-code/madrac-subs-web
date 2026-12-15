export type Locale = 'es' | 'en' | 'pt'

export const LOCALES: ReadonlyArray<{ code: Locale; label: string }> = [
  { code: 'es', label: 'Español' },
  { code: 'en', label: 'English' },
  { code: 'pt', label: 'Português' },
]

export const DEFAULT_LOCALE: Locale = 'es'

/** Cookie donde se guarda la elección manual del usuario. */
export const LOCALE_COOKIE = 'md_locale'

export type ProductKey = 'madrac-subs' | 'madrac-wars' | 'tio-magico'

export type HomeDictionary = {
  hero: {
    prefix: string
    suffix: string
    words: string[]
    accessible: string
    description: string
  }
  products: {
    title: string
    count: string
    cta: string
    items: Record<ProductKey, { description: string; badge: string }>
  }
  footer: {
    tagline: string
    products: string
    support: string
    legal: string
    supportLinks: { support: string; contact: string; faq: string }
    legalLinks: { terms: string; privacy: string }
    rights: string
    madeWith: string
    language: string
  }
}

const es: HomeDictionary = {
  hero: {
    prefix: 'Creamos',
    suffix: 'con IA.',
    words: ['herramientas', 'juegos', 'boludeces'],
    accessible: 'Creamos herramientas con IA.',
    description:
      '"Somos" un estudio enfocado en construir productos creativos y útiles, impulsados por inteligencia artificial.',
  },
  products: {
    title: 'Productos',
    count: '3 productos',
    cta: 'Ver producto',
    items: {
      'madrac-subs': {
        description:
          'Transcripción, traducción, edición y doblaje de video con IA. Descarga la app para Windows o Linux.',
        badge: 'Disponible',
      },
      'madrac-wars': {
        description: 'Un nuevo proyecto de Madrac Studios. Muy pronto más detalles.',
        badge: 'Próximamente',
      },
      'tio-magico': {
        description: 'Un nuevo proyecto de Madrac Studios. Muy pronto más detalles.',
        badge: 'Próximamente',
      },
    },
  },
  footer: {
    tagline: 'Herramientas creativas impulsadas por inteligencia artificial.',
    products: 'Productos',
    support: 'Soporte',
    legal: 'Legal',
    supportLinks: {
      support: 'Soporte técnico',
      contact: 'Contáctanos',
      faq: 'Preguntas frecuentes',
    },
    legalLinks: { terms: 'Términos de uso', privacy: 'Política de privacidad' },
    rights: 'Todos los derechos reservados.',
    madeWith: 'Hecho con IA.',
    language: 'Idioma',
  },
}

const en: HomeDictionary = {
  hero: {
    prefix: 'We create',
    suffix: 'with AI.',
    words: ['tools', 'games', 'nonsense'],
    accessible: 'We create tools with AI.',
    description:
      '"We" are a studio focused on building creative and useful products, powered by artificial intelligence.',
  },
  products: {
    title: 'Products',
    count: '3 products',
    cta: 'View product',
    items: {
      'madrac-subs': {
        description:
          'AI-powered video transcription, translation, editing and dubbing. Download the app for Windows or Linux.',
        badge: 'Available',
      },
      'madrac-wars': {
        description: 'A new project from Madrac Studios. More details coming soon.',
        badge: 'Coming soon',
      },
      'tio-magico': {
        description: 'A new project from Madrac Studios. More details coming soon.',
        badge: 'Coming soon',
      },
    },
  },
  footer: {
    tagline: 'Creative tools powered by artificial intelligence.',
    products: 'Products',
    support: 'Support',
    legal: 'Legal',
    supportLinks: {
      support: 'Technical support',
      contact: 'Contact us',
      faq: 'FAQ',
    },
    legalLinks: { terms: 'Terms of use', privacy: 'Privacy policy' },
    rights: 'All rights reserved.',
    madeWith: 'Made with AI.',
    language: 'Language',
  },
}

const pt: HomeDictionary = {
  hero: {
    prefix: 'Criamos',
    suffix: 'com IA.',
    words: ['ferramentas', 'jogos', 'bobagens'],
    accessible: 'Criamos ferramentas com IA.',
    description:
      '"Somos" um estúdio focado em criar produtos criativos e úteis, impulsionados por inteligência artificial.',
  },
  products: {
    title: 'Produtos',
    count: '3 produtos',
    cta: 'Ver produto',
    items: {
      'madrac-subs': {
        description:
          'Transcrição, tradução, edição e dublagem de vídeo com IA. Baixe o app para Windows ou Linux.',
        badge: 'Disponível',
      },
      'madrac-wars': {
        description: 'Um novo projeto da Madrac Studios. Mais detalhes em breve.',
        badge: 'Em breve',
      },
      'tio-magico': {
        description: 'Um novo projeto da Madrac Studios. Mais detalhes em breve.',
        badge: 'Em breve',
      },
    },
  },
  footer: {
    tagline: 'Ferramentas criativas impulsionadas por inteligência artificial.',
    products: 'Produtos',
    support: 'Suporte',
    legal: 'Jurídico',
    supportLinks: {
      support: 'Suporte técnico',
      contact: 'Fale conosco',
      faq: 'Perguntas frequentes',
    },
    legalLinks: { terms: 'Termos de uso', privacy: 'Política de privacidade' },
    rights: 'Todos os direitos reservados.',
    madeWith: 'Feito com IA.',
    language: 'Idioma',
  },
}

const DICTIONARIES: Record<Locale, HomeDictionary> = { es, en, pt }

export function getHomeDictionary(locale: Locale): HomeDictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES[DEFAULT_LOCALE]
}

export function normalizeLocale(value: string | null | undefined): Locale | null {
  if (!value) return null
  const lower = value.trim().toLowerCase()
  if (lower.startsWith('es')) return 'es'
  if (lower.startsWith('en')) return 'en'
  if (lower.startsWith('pt')) return 'pt'
  return null
}

type WeightedTag = { tag: string; q: number }

function parseAcceptLanguage(acceptLanguage: string): WeightedTag[] {
  return acceptLanguage
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().split(';')
      const qParam = params.find((p) => p.trim().startsWith('q='))
      const q = qParam ? Number.parseFloat(qParam.split('=')[1]) : 1
      return { tag: tag.trim(), q: Number.isFinite(q) ? q : 1 }
    })
    .filter((entry) => entry.tag.length > 0)
    .sort((a, b) => b.q - a.q)
}

/**
 * Prioridad: elección manual guardada en cookie > idioma del navegador
 * (Accept-Language, que sigue al idioma del sistema) > español.
 */
export function resolveLocale(
  acceptLanguage: string | null | undefined,
  cookieLocale: string | null | undefined
): Locale {
  const fromCookie = normalizeLocale(cookieLocale)
  if (fromCookie) return fromCookie

  if (acceptLanguage) {
    for (const { tag } of parseAcceptLanguage(acceptLanguage)) {
      const match = normalizeLocale(tag)
      if (match) return match
    }
  }

  return DEFAULT_LOCALE
}

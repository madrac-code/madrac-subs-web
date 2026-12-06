/** Nombre de la marca / estudio */
export const STUDIO_NAME = 'MADRAC STUDIOS'

/** Nombre del producto Madrac-Subs */
export const APP_NAME = 'MADRAC-SUBS'

/** Descripción corta de Madrac-Subs */
export const APP_TAGLINE =
  'Transcripción, traducción, edición y doblaje de video con IA'

/** URL base de la app */
export const APP_BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'

/** URL del proyecto Supabase */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''

/** URLs de descarga (repositorio público de binarios) */
export const DOWNLOAD_WINDOWS =
  'https://github.com/madrac-web/Madrac-Subs-Releases/releases/download/v2.04Windows/MADRAC-SUBSv2.4.exe'

export const DOWNLOAD_LINUX =
  'https://github.com/madrac-web/Madrac-Subs-Releases/releases/download/v2.04Linux/MADRAC-SUBSv2.04.AppImage'

export const DOWNLOAD_DUBBING_WINDOWS =
  'https://github.com/madrac-web/Madrac-Subs-Releases/releases/download/madrac-dubbingV1.0Windows/madrac-dubbing.exe'

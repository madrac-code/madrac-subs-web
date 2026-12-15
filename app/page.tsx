import { cookies, headers } from 'next/headers'
import { HomeLanding } from '@/components/HomeLanding'
import { LOCALE_COOKIE, resolveLocale } from '@/lib/i18n/home'

export default async function Home() {
  const [cookieStore, headerList] = await Promise.all([cookies(), headers()])

  const locale = resolveLocale(
    headerList.get('accept-language'),
    cookieStore.get(LOCALE_COOKIE)?.value ?? null
  )

  return <HomeLanding locale={locale} />
}

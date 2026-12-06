'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createBrowserSupabaseClient } from '@/lib/supabase-browser'
import { STUDIO_NAME } from '@/lib/constants'
import { useEffect, useRef, useState } from 'react'

const PRODUCTS = [
  { label: 'Madrac-Subs', href: '/productos/madrac-subs' },
  { label: 'Madrac-Wars', href: '/productos/madrac-wars' },
  { label: 'Tio-Magico', href: '/productos/tio-magico' },
]

export function Navbar() {
  const pathname = usePathname()
  const [user, setUser] = useState<{ name: string; avatar: string } | null>(null)
  const [avatarFailed, setAvatarFailed] = useState(false)
  const [openPathname, setOpenPathname] = useState<string | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const productsOpen = openPathname === pathname

  useEffect(() => {
    const supabase = createBrowserSupabaseClient()
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        const meta = data.session.user.user_metadata
        setUser({
          name: meta.full_name || data.session.user.email || 'Usuario',
          avatar: meta.avatar_url || '',
        })
        setAvatarFailed(false)
      }
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const meta = session.user.user_metadata
        setUser({ name: meta.full_name || session.user.email || 'Usuario', avatar: meta.avatar_url || '' })
        setAvatarFailed(false)
      } else {
        setUser(null)
        setAvatarFailed(false)
      }
    })
    return () => listener?.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenPathname(null)
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpenPathname(null)
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  async function iniciarSesionGoogle() {
    const supabase = createBrowserSupabaseClient()
    const redirectTo = `${window.location.origin}/auth/callback`
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo },
    })
  }

  async function cerrarSesion() {
    const supabase = createBrowserSupabaseClient()
    await supabase.auth.signOut()
  }

  const isProductActive = pathname.startsWith('/productos')

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-zinc-800">
      <div className="px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">
        <Link href="/" className="max-sm:text-[13px] sm:text-lg font-bold tracking-tight text-white hover:text-zinc-200 transition-colors">
          {STUDIO_NAME}
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setOpenPathname((prev) => (prev === pathname ? null : pathname))}
              aria-haspopup="menu"
              aria-expanded={productsOpen}
              className={`inline-flex items-center gap-1.5 max-sm:text-[13px] text-sm transition-colors ${
                isProductActive ? 'text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Productos
              <svg
                className={`w-3.5 h-3.5 transition-transform ${productsOpen ? 'rotate-180' : ''}`}
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.51a.75.75 0 01-1.08 0l-4.25-4.51a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </button>

            {productsOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-zinc-800 bg-[#111111] shadow-2xl py-1 overflow-hidden"
              >
                {PRODUCTS.map((product) => {
                  const active = pathname === product.href
                  return (
                    <Link
                      key={product.href}
                      href={product.href}
                      role="menuitem"
                      onClick={() => setOpenPathname(null)}
                      className={`block px-4 py-2.5 text-sm transition-colors ${
                        active
                          ? 'bg-zinc-800 text-white'
                          : 'text-zinc-300 hover:bg-zinc-800/70 hover:text-white'
                      }`}
                    >
                      {product.label}
                    </Link>
                  )
                })}
              </div>
            )}
          </div>

          {user ? (
            <div className="flex items-center gap-2.5">
              {user.avatar && !avatarFailed ? (
                <img
                  src={user.avatar}
                  alt=""
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full shrink-0"
                />
              ) : (
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-zinc-700 flex items-center justify-center text-xs text-zinc-300 shrink-0">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
              <span className="max-sm:hidden text-sm text-zinc-200 max-w-[140px] truncate">{user.name}</span>
              <span className="w-2 h-2 rounded-full bg-green-500 shrink-0" title="Online" />
              <button
                type="button"
                onClick={cerrarSesion}
                className="max-sm:text-[13px] text-sm text-zinc-500 hover:text-zinc-300 transition-colors ml-1"
              >
                Salir
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={iniciarSesionGoogle}
              className="max-sm:text-[13px] text-sm text-zinc-400 hover:text-white transition-colors whitespace-nowrap"
            >
              Iniciar sesión
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}


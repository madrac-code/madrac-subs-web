'use client'

type Download = {
  label: string
  href: string
  platform: 'Windows' | 'Linux' | 'Other'
}

function WindowsIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.5 3.5H11V11H3.5V3.5Zm9.5 0H20.5V11H13V3.5ZM3.5 13H11v7.5H3.5V13Zm9.5 0H20.5v7.5H13V13Z" />
    </svg>
  )
}

function LinuxIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 3c-1.8 0-3.2.9-4.2 2.3-.5.7-.8 1.5-.8 2.4 0 .6.1 1.2.4 1.7-.6.5-1 1.2-1 2.1 0 .4.1.8.3 1.2-.6.4-1 1.1-1 1.9 0 1.3 1.1 2.4 2.4 2.4H16c1.3 0 2.4-1.1 2.4-2.4 0-.8-.4-1.5-1-1.9.2-.4.3-.8.3-1.2 0-.9-.4-1.6-1-2.1.3-.5.4-1.1.4-1.7 0-.9-.3-1.7-.8-2.4C15.2 3.9 13.8 3 12 3Z" />
      <path d="M8.5 14.5c0 1.5 1 2.8 2.5 3.2-.3.3-.5.7-.5 1.1 0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5c0-.4-.2-.8-.5-1.1 1.5-.4 2.5-1.7 2.5-3.2" />
    </svg>
  )
}

function GenericIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0 5-5m-5 5V3" />
    </svg>
  )
}

function DownloadButton({ href, label, platform }: Download) {
  const Icon = platform === 'Windows' ? WindowsIcon : platform === 'Linux' ? LinuxIcon : GenericIcon

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3 sm:px-6 sm:py-3 rounded-xl text-sm sm:text-base font-semibold transition-colors bg-white text-black hover:bg-zinc-200"
    >
      <Icon />
      {label}
    </a>
  )
}

export function ProductDownloadPage({
  name,
  tagline,
  downloads,
}: {
  name: string
  tagline: string
  downloads: Download[]
}) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-24 sm:pt-28 pb-16">
      <div className="w-full max-w-3xl mx-auto text-center space-y-8 sm:space-y-10">
        <div className="space-y-4 sm:space-y-5">
          <p className="text-sm font-medium tracking-[0.2em] text-zinc-500 uppercase">
            Madrac Studios
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
            {name}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-xl mx-auto leading-relaxed px-2 sm:px-0">
            {tagline}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-2 sm:px-0">
          {downloads.map((d) => (
            <DownloadButton key={d.label} {...d} />
          ))}
        </div>

        <p className="text-sm text-zinc-500">Próximamente más información.</p>
      </div>

      <div className="mt-12 sm:mt-16 w-full max-w-4xl mx-auto">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 min-h-[240px] sm:min-h-[360px] w-full flex items-center justify-center overflow-hidden relative">
          <div className="flex flex-col items-center gap-3 text-zinc-600">
            <svg className="w-12 h-12 sm:w-16 sm:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <p className="text-xs sm:text-sm">Demo próximamente</p>
          </div>
        </div>
      </div>

      <footer className="mt-16 sm:mt-20 text-center text-xs sm:text-sm text-zinc-600">
        <p>&copy; {new Date().getFullYear()} {name} · Madrac Studios</p>
      </footer>
    </main>
  )
}

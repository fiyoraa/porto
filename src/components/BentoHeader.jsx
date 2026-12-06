import { useEffect, useState } from 'react'
import { MoonIcon, SearchIcon, SunIcon } from './Icons.jsx'

const NAV_ITEMS = [
  { id: 'overview', href: '#overview', label: 'Tentang' },
  { id: 'capabilities', href: '#capabilities', label: 'Kemampuan' },
  { id: 'proyek', href: '#proyek', label: 'Proyek' },
  { id: 'kontak', href: '#kontak', label: 'Kontak' },
]

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)]'

export function BentoHeader({ brand, theme, onToggleTheme, onOpenCommand }) {
  const isDark = theme === 'dark'
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.IntersectionObserver !== 'function') {
      return undefined
    }
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (elements.length === 0) {
      return undefined
    }
    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px' }
    )
    for (const el of elements) {
      observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-line)] bg-[var(--bg-nav)] backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <a
            href="#"
            translate="no"
            className={`min-w-0 truncate py-1 text-sm font-semibold tracking-tight text-[var(--ink-primary)] transition-[color] duration-150 hover:opacity-80 ${focusRing}`}
          >
            {brand}
          </a>

          <div className="flex shrink-0 items-center gap-2 lg:gap-4">
            <nav aria-label="Navigasi utama" className="hidden items-center gap-0.5 md:flex">
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.id
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'location' : undefined}
                    className={`inline-flex min-h-9 items-center rounded-md px-3 text-[13px] font-medium transition-[color,background-color] duration-150 ${focusRing} ${
                      active
                        ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </nav>

            {onOpenCommand ? (
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Buka menu cepat (Ctrl+K)"
                className={`tactile-press inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] px-2.5 text-xs text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] md:h-8 ${focusRing}`}
              >
                <SearchIcon className="h-3.5 w-3.5" />
                <span translate="no" className="font-mono-spec hidden text-[11px] sm:inline">
                  Ctrl K
                </span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              className={`tactile-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] md:h-8 md:w-8 ${focusRing}`}
            >
              {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <nav
        aria-label="Navigasi bawah seluler"
        className="mobile-safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-line)] bg-[var(--bg-nav)] px-2 pt-1.5 backdrop-blur-md md:hidden"
      >
        <ul className="grid grid-cols-4 gap-1">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active ? 'location' : undefined}
                  className={`flex min-h-11 items-center justify-center rounded-lg px-2 text-xs font-medium transition-[color,background-color] duration-150 ${focusRing} ${
                    active
                      ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}

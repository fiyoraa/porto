import { useCallback, useEffect, useState } from 'react'
import { getUiCopy } from '../data/portfolioData.js'
import { MoonIcon, SearchIcon, SunIcon } from './Icons.jsx'

const SECTION_IDS = ['overview', 'capabilities', 'proyek', 'kontak']

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)]'

export function LanguageToggleButton({ lang = 'id', onToggleLang }) {
  if (!onToggleLang) {
    return null
  }
  const copy = getUiCopy(lang)
  return (
    <button
      type="button"
      onClick={onToggleLang}
      aria-label={copy.nav.langToggleAria}
      className={`tactile-press font-mono-spec inline-flex h-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] px-2.5 text-[11px] hover:border-[var(--border-strong)] md:h-8 ${focusRing}`}
    >
      <span translate="no" className="inline-flex items-center gap-1">
        <span
          className={
            lang === 'id'
              ? 'font-semibold text-[var(--ink-primary)]'
              : 'text-[var(--ink-muted)]'
          }
        >
          ID
        </span>
        <span aria-hidden="true" className="text-[var(--ink-muted)] opacity-50">
          /
        </span>
        <span
          className={
            lang === 'en'
              ? 'font-semibold text-[var(--ink-primary)]'
              : 'text-[var(--ink-muted)]'
          }
        >
          EN
        </span>
      </span>
    </button>
  )
}

export function BentoHeader({
  brand,
  theme,
  onToggleTheme,
  lang = 'id',
  onToggleLang,
  onOpenCommand,
}) {
  const isDark = theme === 'dark'
  const copy = getUiCopy(lang)
  const [activeSection, setActiveSection] = useState('')

  const navItems = [
    { id: 'overview', href: '#overview', label: copy.nav.overview },
    { id: 'capabilities', href: '#capabilities', label: copy.nav.capabilities },
    { id: 'proyek', href: '#proyek', label: copy.nav.projects },
    { id: 'kontak', href: '#kontak', label: copy.nav.contact },
  ]

  const syncActiveSection = useCallback(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return
    }
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean)
    if (elements.length === 0) {
      return
    }

    const docEl = document.documentElement
    const scrollY = window.scrollY || window.pageYOffset || 0
    const viewportH = window.innerHeight || 800
    const scrollH = docEl?.scrollHeight || 0

    if (scrollY > 40 && scrollH > 0 && viewportH + scrollY >= scrollH - 28) {
      setActiveSection(elements[elements.length - 1].id)
      return
    }

    const probeLine = viewportH * 0.34
    let current = ''
    for (const el of elements) {
      const rect = el.getBoundingClientRect()
      if (rect.top <= probeLine) {
        current = el.id
      }
    }
    setActiveSection(current)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined
    }

    let rafId = 0
    function scheduleSync() {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        syncActiveSection()
      })
    }

    syncActiveSection()
    window.addEventListener('scroll', scheduleSync, { passive: true })
    window.addEventListener('resize', scheduleSync, { passive: true })
    window.addEventListener('hashchange', syncActiveSection)

    let observer = null
    if (typeof window.IntersectionObserver === 'function') {
      const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean)
      if (elements.length > 0) {
        observer = new window.IntersectionObserver(() => scheduleSync(), {
          rootMargin: '-20% 0px -45% 0px',
          threshold: [0, 0.25, 0.6],
        })
        for (const el of elements) {
          observer.observe(el)
        }
      }
    }

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
      window.removeEventListener('scroll', scheduleSync)
      window.removeEventListener('resize', scheduleSync)
      window.removeEventListener('hashchange', syncActiveSection)
      observer?.disconnect()
    }
  }, [syncActiveSection])

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-line)] bg-[var(--bg-nav)] backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <a
            href="#"
            translate="no"
            onClick={() => setActiveSection('')}
            className={`min-w-0 truncate py-1 text-sm font-semibold tracking-tight text-[var(--ink-primary)] transition-[color] duration-150 hover:opacity-80 ${focusRing}`}
          >
            {brand}
          </a>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:gap-3">
            <nav aria-label={copy.nav.mainAria} className="hidden items-center gap-0.5 md:flex">
              {navItems.map((item) => {
                const active = activeSection === item.id
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'location' : undefined}
                    onClick={() => setActiveSection(item.id)}
                    className={`inline-flex min-h-8 items-center gap-1.5 rounded-md px-2.5 text-[13px] font-medium transition-[color,background-color] duration-150 ${focusRing} ${
                      active
                        ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--ink-primary)]"
                      />
                    ) : null}
                    <span>{item.label}</span>
                  </a>
                )
              })}
            </nav>

            {onOpenCommand ? (
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label={copy.nav.openCommandAria}
                className={`tactile-press inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] px-2.5 text-xs text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] md:h-8 ${focusRing}`}
              >
                <SearchIcon className="h-3.5 w-3.5" />
                <span translate="no" className="font-mono-spec hidden text-[11px] sm:inline">
                  Ctrl K
                </span>
              </button>
            ) : null}

            <LanguageToggleButton lang={lang} onToggleLang={onToggleLang} />

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? copy.nav.lightModeAria : copy.nav.darkModeAria}
              className={`tactile-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] md:h-8 md:w-8 ${focusRing}`}
            >
              {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <nav
        aria-label={copy.nav.mobileAria}
        className="mobile-safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-line)] bg-[var(--bg-nav)] px-2 pt-1.5 backdrop-blur-md md:hidden"
      >
        <ul className="grid grid-cols-4 gap-1">
          {navItems.map((item) => {
            const active = activeSection === item.id
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active ? 'location' : undefined}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative flex min-h-11 items-center justify-center rounded-lg px-1.5 text-xs transition-[color,background-color] duration-150 ${focusRing} ${
                    active
                      ? 'bg-[var(--bg-elevated)] font-semibold text-[var(--ink-primary)]'
                      : 'font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-1 h-0.5 w-5 rounded-full bg-[var(--ink-primary)]"
                    />
                  ) : null}
                  <span className="truncate">{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}

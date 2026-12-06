import { useEffect, useState } from 'react'
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons.jsx'

const NAV_ITEMS = [
  { href: '#overview', label: 'Overview' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#proyek', label: 'Projects' },
  { href: '#kontak', label: 'Contact' },
]

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

export function BentoHeader({ brand, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isDark = theme === 'dark'

  useEffect(() => {
    if (!menuOpen) {
      return undefined
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4 sm:px-6">
      <div className="flex items-center justify-between gap-4 rounded-full border border-[var(--border-line)] bg-[var(--bg-nav)] px-4 py-2.5 shadow-sm backdrop-blur-md sm:px-6">
        <a
          href="#"
          translate="no"
          onClick={() => setMenuOpen(false)}
          className={`min-w-0 truncate text-sm font-bold tracking-tight text-[var(--ink-primary)] transition-[color] duration-150 hover:text-[var(--accent-text)] ${focusRing}`}
        >
          {brand}
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              translate="no"
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] transition-[color,background-color] duration-150 hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)] ${focusRing}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-line)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] transition-[color,border-color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] ${focusRing}`}
          >
            {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="bento-mobile-nav"
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-line)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] transition-[color,border-color] duration-150 hover:border-[var(--accent-primary)] md:hidden ${focusRing}`}
          >
            {menuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="bento-mobile-nav"
          aria-label="Navigasi seluler"
          className="mt-2 rounded-2xl border border-[var(--border-line)] bg-[var(--bg-surface)] p-2 shadow-lg md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  translate="no"
                  onClick={() => setMenuOpen(false)}
                  className={`block rounded-xl px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-[background-color,color] duration-150 hover:bg-[var(--bg-elevated)] hover:text-[var(--accent-text)] ${focusRing}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}

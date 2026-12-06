import { MoonIcon, SunIcon } from './Icons.jsx'

const NAV_ITEMS = [
  { href: '#overview', label: 'Tentang' },
  { href: '#capabilities', label: 'Kemampuan' },
  { href: '#proyek', label: 'Proyek' },
  { href: '#kontak', label: 'Kontak' },
]

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

export function BentoHeader({ brand, theme, onToggleTheme }) {
  const isDark = theme === 'dark'

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-line)] bg-[var(--bg-nav)] backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-8 sm:py-3.5">
          <a
            href="#"
            translate="no"
            className={`min-w-0 truncate py-1 text-sm font-semibold tracking-tight text-[var(--ink-primary)] transition-[color] duration-150 hover:text-[var(--accent-text)] ${focusRing}`}
          >
            {brand}
          </a>

          <div className="flex shrink-0 items-center gap-4 lg:gap-6">
            {/* Tablet & Desktop Horizontal Top Navigation */}
            <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex lg:gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`inline-flex min-h-11 items-center rounded-lg px-3 text-sm text-[var(--ink-secondary)] transition-[color,background-color] duration-150 hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)] ${focusRing}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-line)] text-[var(--ink-secondary)] transition-[color,border-color] duration-150 hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] md:h-9 md:w-9 ${focusRing}`}
            >
              {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Smartphone Thumbs-First Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi bawah seluler"
        className="mobile-safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-line)] bg-[var(--bg-nav)] px-2 pt-1.5 backdrop-blur-md md:hidden"
      >
        <ul className="grid grid-cols-4 gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`flex min-h-11 items-center justify-center rounded-lg px-2 text-xs font-medium text-[var(--ink-secondary)] transition-[color,background-color] duration-150 hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)] active:bg-[var(--bg-elevated)] ${focusRing}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

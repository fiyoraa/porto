import { ArrowUpIcon, MoonIcon, SunIcon } from './Icons.jsx'

const DOCK_ITEMS = [
  { href: '#profil', label: 'Profil' },
  { href: '#capabilities', label: 'Stack' },
  { href: '#proyek', label: 'Proyek' },
  { href: '#kontak', label: 'Kontak' },
]

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

export function FloatingDock({ theme, onToggleTheme }) {
  const isDark = theme === 'dark'

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed bottom-4 left-1/2 z-40 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-nav)] px-2 py-1.5 shadow-lg backdrop-blur-md"
    >
      <a
        href="#top"
        aria-label="Kembali ke atas"
        className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-secondary)] transition-[color,background-color] duration-150 hover:bg-[var(--accent-tint)] hover:text-[var(--accent-text)] ${focusRing}`}
      >
        <ArrowUpIcon />
      </a>

      <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-[var(--border-line)]" />

      {DOCK_ITEMS.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className={`rounded-full px-3 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-[color,background-color] duration-150 hover:bg-[var(--accent-tint)] hover:text-[var(--accent-text)] sm:px-4 sm:text-sm ${focusRing}`}
        >
          {item.label}
        </a>
      ))}

      <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-[var(--border-line)]" />

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
        className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--ink-primary)] transition-[color,background-color] duration-150 hover:bg-[var(--accent-tint)] hover:text-[var(--accent-text)] ${focusRing}`}
      >
        {isDark ? <SunIcon /> : <MoonIcon />}
      </button>
    </nav>
  )
}

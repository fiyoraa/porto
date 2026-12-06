import { useEffect, useMemo, useRef, useState } from 'react'
import { getUiCopy } from '../data/portfolioData.js'
import { ArrowUpRightIcon, CloseIcon, SearchIcon } from './Icons.jsx'

export function CommandMenu({
  open,
  onClose,
  onOpenDemo,
  onToggleTheme,
  onToggleLang,
  theme,
  lang = 'id',
  email,
  cvUrl,
  githubUrl,
}) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const copy = getUiCopy(lang)

  const actions = useMemo(
    () => [
      {
        id: 'sim-coldchain',
        group: copy.command.groups.sims,
        label: copy.command.items.simColdchain,
        hint: 'SQL + MongoDB',
        run: () => onOpenDemo('coldchain'),
      },
      {
        id: 'sim-queue',
        group: copy.command.groups.sims,
        label: copy.command.items.simQueue,
        hint: copy.command.hints.webOop,
        run: () => onOpenDemo('queue'),
      },
      {
        id: 'sim-room',
        group: copy.command.groups.sims,
        label: copy.command.items.simRoom,
        hint: copy.command.hints.sysAnalysis,
        run: () => onOpenDemo('campus-room'),
      },
      {
        id: 'nav-overview',
        group: copy.command.groups.nav,
        label: copy.command.items.jumpOverview,
        hint: '#overview',
        run: () => {
          window.location.hash = '#overview'
        },
      },
      {
        id: 'nav-capabilities',
        group: copy.command.groups.nav,
        label: copy.command.items.jumpCapabilities,
        hint: '#capabilities',
        run: () => {
          window.location.hash = '#capabilities'
        },
      },
      {
        id: 'nav-projects',
        group: copy.command.groups.nav,
        label: copy.command.items.jumpProjects,
        hint: '#proyek',
        run: () => {
          window.location.hash = '#proyek'
        },
      },
      {
        id: 'nav-contact',
        group: copy.command.groups.nav,
        label: copy.command.items.jumpContact,
        hint: '#kontak',
        run: () => {
          window.location.hash = '#kontak'
        },
      },
      {
        id: 'act-lang',
        group: copy.command.groups.actions,
        label: copy.command.items.switchLang,
        hint: copy.command.hints.lang,
        run: () => {
          if (onToggleLang) onToggleLang()
        },
      },
      {
        id: 'act-theme',
        group: copy.command.groups.actions,
        label:
          theme === 'dark' ? copy.command.items.switchLight : copy.command.items.switchDark,
        hint: copy.command.hints.theme,
        run: () => onToggleTheme(),
      },
      {
        id: 'act-cv',
        group: copy.command.groups.actions,
        label: copy.command.items.openCv,
        hint: 'PDF',
        run: () => {
          if (cvUrl) window.open(cvUrl, '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'act-github',
        group: copy.command.groups.actions,
        label: copy.command.items.openGithub,
        hint: copy.command.hints.external,
        run: () => {
          if (githubUrl) window.open(githubUrl, '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'act-email',
        group: copy.command.groups.actions,
        label: `${copy.command.items.copyEmailPrefix} (${email})`,
        hint: 'Clipboard',
        run: () => {
          if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(email).catch(() => {})
          }
        },
      },
    ],
    [copy, cvUrl, email, githubUrl, onOpenDemo, onToggleLang, onToggleTheme, theme]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    )
  }, [actions, query])

  useEffect(() => {
    if (!open) {
      setQuery('')
      setActiveIndex(0)
      return undefined
    }
    const timer = setTimeout(() => {
      inputRef.current?.focus()
    }, 10)
    function handleWindowEscape(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', handleWindowEscape)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', handleWindowEscape)
    }
  }, [open, onClose])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  if (!open) {
    return null
  }

  function executeItem(item) {
    if (!item) return
    onClose()
    item.run()
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0))
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
      )
      return
    }
    if (event.key === 'Enter' && filtered[activeIndex]) {
      event.preventDefault()
      executeItem(filtered[activeIndex])
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.command.dialogAria}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="overlay-shadow w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]">
        <div className="flex items-center gap-3 border-b border-[var(--border-line)] px-4 py-3">
          <SearchIcon className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
          <input
            ref={inputRef}
            type="text"
            name="commandQuery"
            autoComplete="off"
            spellCheck={false}
            aria-label={copy.command.inputAria}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.command.placeholder}
            className="w-full bg-transparent text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:outline-none sm:text-sm"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.command.closeAria}
            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-[var(--ink-primary)]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <ul className="max-h-72 overflow-y-auto overscroll-contain p-1.5">
          {filtered.length > 0 ? (
            filtered.map((item, idx) => {
              const selected = idx === activeIndex
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => executeItem(item)}
                    className={`flex min-h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm ${
                      selected
                        ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)]'
                    }`}
                  >
                    <span className="truncate font-medium">{item.label}</span>
                    <span className="font-mono-spec inline-flex shrink-0 items-center gap-1 text-[11px] text-[var(--ink-muted)]">
                      <span translate="no">{item.hint}</span>
                      <ArrowUpRightIcon className="h-3 w-3" />
                    </span>
                  </button>
                </li>
              )
            })
          ) : (
            <li className="px-3 py-6 text-center text-sm text-[var(--ink-muted)]">
              {copy.command.emptyPrefix} "{query}".
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}

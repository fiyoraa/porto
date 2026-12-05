import { useEffect, useRef, useState } from 'react'
import { CheckIcon, CopyIcon } from './Icons.jsx'

const CURRENT_YEAR = new Intl.DateTimeFormat('id-ID', { year: 'numeric' }).format(new Date())

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

const linkClass = `font-semibold text-[var(--accent-text)] underline decoration-[var(--accent-border)] underline-offset-4 transition-[color] duration-150 hover:text-[var(--accent-hover)] ${focusRing}`

export function ContactSection({ contact }) {
  const [copyStatus, setCopyStatus] = useState('')
  const [copied, setCopied] = useState(false)
  const resetTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  async function handleCopyEmail() {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current)
    }
    try {
      if (!navigator?.clipboard?.writeText) {
        throw new Error('Clipboard unavailable')
      }
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setCopyStatus(`Email tersalin: ${contact.email}`)
    } catch (_err) {
      setCopied(false)
      setCopyStatus(`Salin manual alamat email: ${contact.email}`)
    }
    resetTimerRef.current = setTimeout(() => {
      setCopied(false)
      setCopyStatus('')
    }, 3500)
  }

  const githubUrl = typeof contact.githubUrl === 'string' ? contact.githubUrl.trim() : ''
  const linkedinUrl = typeof contact.linkedinUrl === 'string' ? contact.linkedinUrl.trim() : ''

  return (
    <section
      id="kontak"
      className="scroll-mt-8 border-t border-[var(--border-strong)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="font-editorial text-3xl font-semibold tracking-tight text-balance text-[var(--ink-primary)] sm:text-4xl">
          {contact.heading}
        </h2>
        <p className="font-editorial mt-4 max-w-[58ch] text-lg leading-[1.75] text-[var(--ink-secondary)]">
          {contact.description}
        </p>

        <dl className="mt-8 divide-y divide-dashed divide-[var(--border-line)] border-y border-[var(--border-line)]">
          <div className="grid gap-2 py-4 sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-6">
            <dt className="font-mono-spec text-xs font-semibold text-[var(--ink-muted)]">Email</dt>
            <dd className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span translate="no" className="break-all text-sm font-semibold text-[var(--ink-primary)]">
                {contact.email}
              </span>
              <a href={`mailto:${contact.email}`} className={`text-sm ${linkClass}`}>
                Kirim Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[var(--border-strong)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-primary)] transition-[border-color,color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] ${focusRing}`}
              >
                {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
                <span>{copied ? 'Email Tersalin' : 'Salin Email'}</span>
              </button>
            </dd>
          </div>

          <div className="grid gap-2 py-4 sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-6">
            <dt className="font-mono-spec text-xs font-semibold text-[var(--ink-muted)]">WhatsApp</dt>
            <dd className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span translate="no" className="font-mono-spec text-sm font-semibold text-[var(--ink-primary)]">
                {contact.whatsappDisplay}
              </span>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-sm ${linkClass}`}
              >
                Chat via WhatsApp
              </a>
            </dd>
          </div>

          <div className="grid gap-2 py-4 sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-6">
            <dt className="font-mono-spec text-xs font-semibold text-[var(--ink-muted)]">Instagram</dt>
            <dd className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span translate="no" className="font-mono-spec text-sm font-semibold text-[var(--ink-primary)]">
                {contact.instagramHandle}
              </span>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-sm ${linkClass}`}
              >
                Buka Instagram
              </a>
            </dd>
          </div>

          {githubUrl ? (
            <div className="grid gap-2 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <dt className="font-mono-spec text-xs font-semibold text-[var(--ink-muted)]">GitHub</dt>
              <dd>
                <a href={githubUrl} target="_blank" rel="noopener noreferrer" className={`text-sm ${linkClass}`}>
                  {githubUrl}
                </a>
              </dd>
            </div>
          ) : null}

          {linkedinUrl ? (
            <div className="grid gap-2 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <dt className="font-mono-spec text-xs font-semibold text-[var(--ink-muted)]">LinkedIn</dt>
              <dd>
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className={`text-sm ${linkClass}`}>
                  {linkedinUrl}
                </a>
              </dd>
            </div>
          ) : null}
        </dl>

        <div
          role="status"
          aria-live="polite"
          className="font-mono-spec mt-4 min-h-5 text-xs font-medium text-[var(--accent-text)]"
        >
          {copyStatus}
        </div>
      </div>
    </section>
  )
}

export function SiteFooter({ ownerName }) {
  return (
    <footer className="border-t border-[var(--border-line)] pt-6 pb-28">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-2 px-5 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:px-8">
        <p>
          © {CURRENT_YEAR} <span translate="no">{ownerName}</span> · Palembang, ID
        </p>
        <p translate="no" className="font-mono-spec">
          Information Systems · Univ. Multi Data Palembang
        </p>
      </div>
    </footer>
  )
}

import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  InstagramIcon,
  MailIcon,
  WhatsAppIcon,
} from './Icons.jsx'

const CURRENT_YEAR = new Intl.DateTimeFormat('id-ID', { year: 'numeric' }).format(new Date())

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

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
    <section id="kontak" className="scroll-mt-24 pt-10">
      <div className="bento-card p-6 sm:p-9">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p
              translate="no"
              className="font-mono-spec text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase"
            >
              Direct Contact
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-balance text-[var(--ink-primary)] sm:text-3xl">
              {contact.heading}
            </h2>
            <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
              {contact.description}
            </p>
            <p
              translate="no"
              className="font-mono-spec mt-4 text-sm font-semibold text-[var(--ink-primary)] sm:text-base"
            >
              {contact.email}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
            <a
              href={`mailto:${contact.email}`}
              className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-bold text-[var(--accent-contrast)] transition-[background-color] duration-150 hover:bg-[var(--accent-hover)] sm:text-sm ${focusRing}`}
            >
              <MailIcon className="h-4 w-4" />
              <span>Kirim Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-[border-color,color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] sm:text-sm ${focusRing}`}
            >
              {copied ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
              <span>{copied ? 'Email Tersalin' : 'Salin Email'}</span>
            </button>

            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-[border-color,color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] sm:text-sm ${focusRing}`}
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span translate="no">WhatsApp</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>

            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-[border-color,color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] sm:text-sm ${focusRing}`}
            >
              <InstagramIcon className="h-4 w-4" />
              <span translate="no">Instagram</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>

            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-[border-color,color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] sm:text-sm ${focusRing}`}
              >
                <span translate="no">GitHub</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            ) : null}

            {linkedinUrl ? (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-[border-color,color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] sm:text-sm ${focusRing}`}
              >
                <span translate="no">LinkedIn</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>

        <div
          role="status"
          aria-live="polite"
          className="font-mono-spec mt-3 min-h-4 text-xs font-medium text-[var(--accent-text)]"
        >
          {copyStatus}
        </div>
      </div>
    </section>
  )
}

export function SiteFooter({ ownerName }) {
  return (
    <footer className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-2 border-t border-[var(--border-line)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
        <p>
          © {CURRENT_YEAR} <span translate="no">{ownerName}</span> · Palembang, ID
        </p>
        <p translate="no" className="font-mono-spec">
          Information Systems · Universitas Multi Data Palembang
        </p>
      </div>
    </footer>
  )
}

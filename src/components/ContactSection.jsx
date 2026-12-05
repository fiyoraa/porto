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
    <section id="kontak" className="scroll-mt-24 pt-16 pb-12 sm:pt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="blueprint-panel rounded-lg p-6 sm:p-10">
          <div className="flex items-baseline gap-3">
            <span
              translate="no"
              className="font-mono-spec text-xs font-semibold text-[var(--accent-text)]"
            >
              04 //
            </span>
            <h2 className="font-editorial text-3xl font-semibold tracking-tight text-balance text-[var(--ink-primary)] sm:text-4xl">
              {contact.heading}
            </h2>
          </div>

          <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            {contact.description}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Email Card */}
            <div className="flex flex-col justify-between rounded-md border border-[var(--border-line)] bg-[var(--bg-canvas)] p-4">
              <div>
                <div className="flex items-center gap-2 text-[var(--accent-text)]">
                  <MailIcon className="h-4 w-4" />
                  <span translate="no" className="font-mono-spec text-xs font-semibold">
                    EMAIL
                  </span>
                </div>
                <p
                  translate="no"
                  className="mt-2 break-all text-sm font-semibold text-[var(--ink-primary)]"
                >
                  {contact.email}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-1.5 rounded bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-contrast)] transition-[background-color] duration-150 hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                >
                  Kirim Email
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-[border-color,color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                >
                  {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Email Tersalin' : 'Salin Email'}</span>
                </button>
              </div>
            </div>

            {/* WhatsApp Card */}
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-md border border-[var(--border-line)] bg-[var(--bg-canvas)] p-4 transition-[border-color,background-color] duration-150 hover:border-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <div>
                <div className="flex items-center justify-between text-[var(--accent-text)]">
                  <span className="inline-flex items-center gap-2">
                    <WhatsAppIcon className="h-4 w-4" />
                    <span translate="no" className="font-mono-spec text-xs font-semibold">
                      WHATSAPP
                    </span>
                  </span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </div>
                <p
                  translate="no"
                  className="font-mono-spec mt-2 text-sm font-semibold text-[var(--ink-primary)]"
                >
                  {contact.whatsappDisplay}
                </p>
              </div>
              <span className="mt-4 text-xs font-medium text-[var(--ink-secondary)] group-hover:text-[var(--accent-text)]">
                Chat langsung via WhatsApp
              </span>
            </a>

            {/* Instagram Card */}
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-md border border-[var(--border-line)] bg-[var(--bg-canvas)] p-4 transition-[border-color,background-color] duration-150 hover:border-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <div>
                <div className="flex items-center justify-between text-[var(--accent-text)]">
                  <span className="inline-flex items-center gap-2">
                    <InstagramIcon className="h-4 w-4" />
                    <span translate="no" className="font-mono-spec text-xs font-semibold">
                      INSTAGRAM
                    </span>
                  </span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </div>
                <p
                  translate="no"
                  className="font-mono-spec mt-2 text-sm font-semibold text-[var(--ink-primary)]"
                >
                  {contact.instagramHandle}
                </p>
              </div>
              <span className="mt-4 text-xs font-medium text-[var(--ink-secondary)] group-hover:text-[var(--accent-text)]">
                Lihat profil Instagram
              </span>
            </a>
          </div>

          {githubUrl || linkedinUrl ? (
            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-dashed border-[var(--border-line)] pt-4">
              {githubUrl ? (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-spec inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-secondary)] transition-[color] duration-150 hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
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
                  className="font-mono-spec inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-secondary)] transition-[color] duration-150 hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                >
                  <span translate="no">LinkedIn</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          ) : null}

          <div
            role="status"
            aria-live="polite"
            className="font-mono-spec mt-4 min-h-5 text-xs font-medium text-[var(--accent-text)]"
          >
            {copyStatus}
          </div>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter({ ownerName }) {
  return (
    <footer className="pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-2 border-t border-[var(--border-line)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} <span translate="no">{ownerName}</span> · Palembang, ID
          </p>
          <p translate="no" className="font-mono-spec">
            INFORMATION SYSTEMS · UNIV. MULTI DATA PALEMBANG
          </p>
        </div>
      </div>
    </footer>
  )
}

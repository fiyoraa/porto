import { useEffect, useRef, useState } from 'react'
import { getUiCopy } from '../data/portfolioData.js'
import { ArrowUpRightIcon, CheckIcon, CopyIcon, FileTextIcon } from './Icons.jsx'

const CURRENT_YEAR = new Intl.DateTimeFormat('id-ID', { year: 'numeric' }).format(new Date())

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)]'

export function ContactSection({ contact, cvUrl, lang = 'id' }) {
  const [copyStatus, setCopyStatus] = useState('')
  const [copied, setCopied] = useState(false)
  const resetTimerRef = useRef(null)
  const copy = getUiCopy(lang)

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
      setCopyStatus(`${copy.contact.copiedStatusPrefix} ${contact.email}`)
    } catch (_err) {
      setCopied(false)
      setCopyStatus(`${copy.contact.manualCopyPrefix} ${contact.email}`)
    }
    resetTimerRef.current = setTimeout(() => {
      setCopied(false)
      setCopyStatus('')
    }, 3500)
  }

  const githubUrl = typeof contact.githubUrl === 'string' ? contact.githubUrl.trim() : ''
  const githubDisplay =
    typeof contact.githubHandle === 'string' && contact.githubHandle.trim().length > 0
      ? contact.githubHandle.trim()
      : 'GitHub'
  const linkedinUrl = typeof contact.linkedinUrl === 'string' ? contact.linkedinUrl.trim() : ''
  const cleanCvUrl = typeof cvUrl === 'string' && cvUrl.trim().length > 0 ? cvUrl.trim() : ''

  return (
    <section
      id="kontak"
      className="scroll-mt-20 border-t border-[var(--border-line)] py-12 sm:py-16"
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div>
          <h2 className="text-lg font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
            {contact.heading}
          </h2>
          <p className="mt-2.5 max-w-[50ch] text-[15px] leading-[1.7] text-pretty text-[var(--ink-secondary)]">
            {contact.description}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
            <a
              href={`mailto:${contact.email}`}
              aria-label={`${copy.contact.sendEmailAriaPrefix} ${contact.email}`}
              className={`tactile-press inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-xs font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] sm:min-h-9 sm:text-sm ${focusRing}`}
            >
              {copy.contact.sendEmail}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`tactile-press inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] sm:min-h-9 sm:text-sm ${focusRing}`}
            >
              {copied ? (
                <CheckIcon className="h-3.5 w-3.5" />
              ) : (
                <CopyIcon className="h-3.5 w-3.5 text-[var(--ink-secondary)]" />
              )}
              <span>{copied ? copy.contact.emailCopied : copy.contact.copyEmail}</span>
            </button>

            {cleanCvUrl ? (
              <a
                href={cleanCvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`tactile-press inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] sm:min-h-9 sm:text-sm ${focusRing}`}
              >
                <FileTextIcon className="h-3.5 w-3.5 text-[var(--ink-secondary)]" />
                <span>{copy.contact.viewCv}</span>
              </a>
            ) : null}
          </div>

          <div
            role="status"
            aria-live="polite"
            className="font-mono-spec mt-3 min-h-4 text-xs text-[var(--ink-secondary)]"
          >
            {copyStatus}
          </div>
        </div>

        <dl className="divide-y divide-[var(--border-line)] border-y border-[var(--border-line)] text-sm">
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-xs text-[var(--ink-muted)]">Email</dt>
            <dd translate="no" className="font-mono-spec text-[13px] text-[var(--ink-primary)]">
              {contact.email}
            </dd>
          </div>

          {githubUrl ? (
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-xs text-[var(--ink-muted)]">GitHub</dt>
              <dd>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub ${githubDisplay}`}
                  className={`font-mono-spec inline-flex items-center gap-1.5 text-[13px] text-[var(--ink-primary)] underline decoration-[var(--border-strong)] transition-[color] duration-150 hover:opacity-75 ${focusRing}`}
                >
                  <span translate="no">{githubDisplay}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                </a>
              </dd>
            </div>
          ) : null}

          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-xs text-[var(--ink-muted)]">WhatsApp</dt>
            <dd>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat WhatsApp ${contact.whatsappDisplay}`}
                className={`font-mono-spec inline-flex items-center gap-1.5 text-[13px] text-[var(--ink-primary)] underline decoration-[var(--border-strong)] transition-[color] duration-150 hover:opacity-75 ${focusRing}`}
              >
                <span translate="no">{contact.whatsappDisplay}</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              </a>
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-xs text-[var(--ink-muted)]">Instagram</dt>
            <dd>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${contact.instagramHandle}`}
                className={`font-mono-spec inline-flex items-center gap-1.5 text-[13px] text-[var(--ink-primary)] underline decoration-[var(--border-strong)] transition-[color] duration-150 hover:opacity-75 ${focusRing}`}
              >
                <span translate="no">{contact.instagramHandle}</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              </a>
            </dd>
          </div>

          {linkedinUrl ? (
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-xs text-[var(--ink-muted)]">LinkedIn</dt>
              <dd>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-[13px] text-[var(--ink-primary)] underline decoration-[var(--border-strong)] hover:opacity-75 ${focusRing}`}
                >
                  <span translate="no">LinkedIn</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                </a>
              </dd>
            </div>
          ) : null}
        </dl>
      </div>
    </section>
  )
}

export function SiteFooter({ ownerName }) {
  return (
    <footer className="border-t border-[var(--border-line)] pt-7 pb-24 md:pb-8">
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-2 px-4 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:px-8">
        <p>
          © {CURRENT_YEAR} <span translate="no">{ownerName}</span>
        </p>
        <p>Universitas Multi Data Palembang · Palembang</p>
      </div>
    </footer>
  )
}

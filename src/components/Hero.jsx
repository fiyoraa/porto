import { useState } from 'react'
import { ArrowDownIcon } from './Icons.jsx'

function IdentitySpecCard({ owner, systemFlow }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const imageSrc =
    typeof owner.profileImage === 'string' && owner.profileImage.trim().length > 0
      ? owner.profileImage.trim()
      : null
  const showImage = imageSrc !== null && failedSrc !== imageSrc

  return (
    <aside
      aria-label="Kartu spesifikasi profil"
      className="blueprint-panel rounded-lg p-6 shadow-xs"
    >
      <div className="flex items-center justify-between border-b border-dashed border-[var(--border-line)] pb-3">
        <span translate="no" className="font-mono-spec text-[11px] font-medium text-[var(--ink-muted)]">
          SPEC_SHEET // 00
        </span>
        <span translate="no" className="font-mono-spec text-[11px] text-[var(--accent-text)]">
          {owner.location}
        </span>
      </div>

      {showImage ? (
        <div className="mt-4 overflow-hidden rounded-md border border-[var(--border-line)] bg-[var(--bg-surface)]">
          <img
            src={imageSrc}
            alt={`Foto profil ${owner.fullName}`}
            width={320}
            height={380}
            fetchPriority="high"
            onError={() => setFailedSrc(imageSrc)}
            className="h-64 w-full object-cover"
          />
        </div>
      ) : (
        <div className="mt-4 flex flex-col items-start gap-3 rounded-md border border-[var(--border-line)] bg-[var(--bg-surface)] px-5 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono-spec text-[11px] text-[var(--ink-muted)]">IDENTITY MONOGRAM</p>
            <p
              translate="no"
              className="font-editorial mt-1 text-4xl font-semibold tracking-tight text-[var(--ink-primary)]"
            >
              {owner.initials}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="font-mono-spec text-[11px] text-[var(--ink-muted)]">ACADEMIC TRACK</p>
            <p className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
              Information Systems
            </p>
            <p className="text-xs text-[var(--ink-secondary)]">Univ. Multi Data Palembang</p>
          </div>
        </div>
      )}

      <div className="mt-5">
        <p className="font-mono-spec text-[11px] font-medium text-[var(--ink-muted)]">
          SYSTEM LIFECYCLE FOCUS
        </p>
        <ol className="mt-2.5 space-y-2">
          {systemFlow.map((node) => (
            <li
              key={node.id}
              className="flex items-center justify-between rounded border border-[var(--border-line)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
            >
              <span translate="no" className="font-mono-spec font-semibold text-[var(--accent-text)]">
                {node.code} //
              </span>
              <span className="font-medium text-[var(--ink-primary)]">{node.shortLabel}</span>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  )
}

export function Hero({ owner, systemFlow }) {
  return (
    <section className="border-b border-[var(--border-line)] py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.35fr_0.95fr] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span
              translate="no"
              className="font-mono-spec inline-flex items-center rounded border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2.5 py-1 text-xs font-medium text-[var(--accent-text)]"
            >
              {owner.statusTag}
            </span>
            <span className="font-mono-spec text-xs text-[var(--ink-muted)]">
              Open for Internship &amp; Collaboration
            </span>
          </div>

          <h1 className="font-editorial mt-5 text-4xl font-semibold tracking-tight text-balance text-[var(--ink-primary)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
            {owner.fullName}
          </h1>

          <p className="mt-3 text-base font-semibold text-[var(--accent-text)] sm:text-lg">
            {owner.roleSubtitle}
          </p>

          <p className="mt-5 max-w-[64ch] text-base leading-relaxed text-[var(--ink-secondary)]">
            {owner.heroIntro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#proyek"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-[background-color,transform] duration-150 hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <span>Lihat Proyek</span>
              <ArrowDownIcon className="h-4 w-4" />
            </a>

            <a
              href="#kontak"
              className="inline-flex items-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-[border-color,color,background-color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              Hubungi Saya
            </a>
          </div>
        </div>

        <IdentitySpecCard owner={owner} systemFlow={systemFlow} />
      </div>
    </section>
  )
}

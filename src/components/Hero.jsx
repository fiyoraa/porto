import { useState } from 'react'
import { ArrowDownIcon } from './Icons.jsx'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

export function Hero({ owner }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const imageSrc =
    typeof owner.profileImage === 'string' && owner.profileImage.trim().length > 0
      ? owner.profileImage.trim()
      : null
  const showImage = imageSrc !== null && failedSrc !== imageSrc

  return (
    <section aria-label="Perkenalan utama" className="pt-6">
      <div className="grid gap-4 lg:grid-cols-[1.72fr_1fr] lg:items-stretch">
        {/* Main Executive Intro Bento Card */}
        <div className="bento-card flex flex-col justify-between p-6 sm:p-9">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-tint)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-text)]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
              <span translate="no">Open for IT / Information Systems Internship</span>
            </span>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-balance text-[var(--ink-primary)] sm:text-5xl lg:text-[3.1rem] lg:leading-[1.1]">
              {owner.fullName}
            </h1>

            <p translate="no" className="mt-2.5 text-sm font-semibold text-[var(--accent-text)] sm:text-base">
              {owner.roleSubtitle}
            </p>

            <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {owner.heroIntro}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#proyek"
                className={`inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-bold text-[var(--accent-contrast)] transition-[background-color] duration-150 hover:bg-[var(--accent-hover)] sm:text-sm ${focusRing}`}
              >
                <span>Lihat Proyek</span>
                <ArrowDownIcon className="h-4 w-4" />
              </a>

              <a
                href="#kontak"
                className={`inline-flex items-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-[border-color,color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] sm:text-sm ${focusRing}`}
              >
                Hubungi Saya
              </a>
            </div>
          </div>

          {/* Bottom Metrics Bar */}
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[var(--border-line)] pt-5">
            <div>
              <dt translate="no" className="font-mono-spec text-[11px] font-medium text-[var(--ink-muted)]">
                ACADEMIC
              </dt>
              <dd translate="no" className="mt-1 text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                Semester 05
              </dd>
            </div>
            <div>
              <dt translate="no" className="font-mono-spec text-[11px] font-medium text-[var(--ink-muted)]">
                CORE PILLARS
              </dt>
              <dd translate="no" className="mt-1 text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                System · Web · DB
              </dd>
            </div>
            <div>
              <dt translate="no" className="font-mono-spec text-[11px] font-medium text-[var(--ink-muted)]">
                LOCATION
              </dt>
              <dd translate="no" className="mt-1 text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                Palembang, ID
              </dd>
            </div>
          </dl>
        </div>

        {/* Dedicated Portrait Photo Bento Card */}
        <div className="bento-card relative min-h-[340px] overflow-hidden lg:min-h-full">
          {showImage ? (
            <>
              <img
                src={imageSrc}
                alt={`Foto profil ${owner.fullName}`}
                width={640}
                height={800}
                fetchPriority="high"
                onError={() => setFailedSrc(imageSrc)}
                className="h-full w-full object-cover object-[50%_32%]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-5">
                <p translate="no" className="font-mono-spec text-[11px] font-medium text-white/85">
                  INFORMATION SYSTEMS · MDP
                </p>
              </div>
            </>
          ) : (
            <div className="flex h-full min-h-[340px] flex-col items-center justify-center gap-2 bg-[var(--bg-elevated)] p-6 text-center">
              <span
                translate="no"
                className="text-5xl font-extrabold tracking-tight text-[var(--accent-text)]"
              >
                {owner.initials}
              </span>
              <span translate="no" className="font-mono-spec text-xs text-[var(--ink-muted)]">
                Information Systems · MDP
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

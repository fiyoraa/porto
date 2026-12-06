import { useState } from 'react'
import { ArrowDownIcon, FileTextIcon } from './Icons.jsx'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

export function Hero({ owner }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const imageSrc =
    typeof owner.profileImage === 'string' && owner.profileImage.trim().length > 0
      ? owner.profileImage.trim()
      : null
  const showImage = imageSrc !== null && failedSrc !== imageSrc
  const cvUrl =
    typeof owner.cvUrl === 'string' && owner.cvUrl.trim().length > 0 ? owner.cvUrl.trim() : null

  return (
    <section aria-label="Perkenalan utama" className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
      <div className="grid items-center gap-7 md:grid-cols-[1.22fr_0.88fr] md:gap-9 lg:grid-cols-[1.35fr_0.85fr] lg:gap-14">
        <div className="order-2 md:order-1">
          <h1 className="text-3xl font-bold tracking-[-0.025em] text-balance text-[var(--ink-primary)] sm:text-4xl md:text-[2.65rem] lg:text-[3.5rem] lg:leading-[1.06]">
            {owner.fullName}
          </h1>

          <p translate="no" className="mt-2.5 text-sm font-medium text-[var(--accent-text)] sm:text-base lg:text-lg">
            {owner.roleSubtitle}
          </p>

          <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-base lg:text-[1.0625rem]">
            {owner.heroIntro}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
            <a
              href="#proyek"
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-[background-color] duration-150 hover:bg-[var(--accent-hover)] ${focusRing}`}
            >
              <span>Lihat Proyek</span>
              <ArrowDownIcon className="h-4 w-4" />
            </a>

            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-[border-color,color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] ${focusRing}`}
              >
                <FileTextIcon className="h-4 w-4" />
                <span>Lihat CV (PDF)</span>
              </a>
            ) : null}

            <a
              href="#kontak"
              className={`inline-flex min-h-11 items-center justify-center px-2 text-sm font-medium text-[var(--ink-secondary)] underline decoration-[var(--border-strong)] transition-[color,text-decoration-color] duration-150 hover:text-[var(--ink-primary)] hover:decoration-[var(--accent-primary)] ${focusRing}`}
            >
              Hubungi Saya
            </a>
          </div>
        </div>

        {/* Mobile: wide compact frame on top; Tablet: medium portrait right; Desktop: full studio portrait */}
        <div className="order-1 md:order-2 md:justify-self-end">
          {showImage ? (
            <div className="photo-shadow aspect-[16/10] max-h-60 w-full overflow-hidden rounded-xl border border-[var(--border-line)] bg-[var(--bg-surface)] sm:max-h-72 md:aspect-[4/5] md:max-h-none md:max-w-[16.5rem] lg:max-w-[20rem]">
              <img
                src={imageSrc}
                alt={`Foto profil ${owner.fullName}`}
                width={640}
                height={800}
                fetchPriority="high"
                onError={() => setFailedSrc(imageSrc)}
                className="h-full w-full object-cover object-[50%_30%]"
              />
            </div>
          ) : (
            <div className="flex aspect-[16/10] max-h-52 w-full flex-col items-center justify-center rounded-xl border border-[var(--border-line)] bg-[var(--bg-surface)] p-6 text-center md:aspect-[4/5] md:max-h-none md:max-w-[16.5rem] lg:max-w-[20rem]">
              <span
                translate="no"
                className="text-4xl font-bold tracking-tight text-[var(--ink-primary)]"
              >
                {owner.initials}
              </span>
              <span className="mt-2 text-xs text-[var(--ink-muted)]">Palembang, Indonesia</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

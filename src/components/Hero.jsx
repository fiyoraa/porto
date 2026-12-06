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
    <section aria-label="Perkenalan utama" className="pt-12 pb-16 sm:pt-16 sm:pb-20">
      <div className="grid items-center gap-10 md:grid-cols-[1.35fr_0.85fr] lg:gap-14">
        <div>
          <h1 className="text-4xl font-bold tracking-[-0.025em] text-balance text-[var(--ink-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            {owner.fullName}
          </h1>

          <p translate="no" className="mt-3 text-base font-medium text-[var(--accent-text)] sm:text-lg">
            {owner.roleSubtitle}
          </p>

          <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[1.0625rem]">
            {owner.heroIntro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#proyek"
              className={`inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-[background-color] duration-150 hover:bg-[var(--accent-hover)] ${focusRing}`}
            >
              <span>Lihat Proyek</span>
              <ArrowDownIcon className="h-4 w-4" />
            </a>

            <a
              href="#kontak"
              className={`text-sm font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] transition-[color,text-decoration-color] duration-150 hover:text-[var(--accent-text)] hover:decoration-[var(--accent-primary)] ${focusRing}`}
            >
              Hubungi Saya
            </a>
          </div>
        </div>

        <div className="md:justify-self-end">
          {showImage ? (
            <div className="photo-shadow aspect-[4/5] w-full max-w-[20rem] overflow-hidden rounded-xl border border-[var(--border-line)] bg-[var(--bg-surface)]">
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
            <div className="flex aspect-[4/5] w-full max-w-[20rem] flex-col items-center justify-center rounded-xl border border-[var(--border-line)] bg-[var(--bg-surface)] p-8 text-center">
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

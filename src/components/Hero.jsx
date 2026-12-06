import { useState } from 'react'
import { getUiCopy } from '../data/portfolioData.js'
import { ArrowDownIcon, FileTextIcon } from './Icons.jsx'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)]'

export function Hero({ owner, lang = 'id' }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const copy = getUiCopy(lang)
  const imageSrc =
    typeof owner.profileImage === 'string' && owner.profileImage.trim().length > 0
      ? owner.profileImage.trim()
      : null
  const showImage = imageSrc !== null && failedSrc !== imageSrc
  const cvUrl =
    typeof owner.cvUrl === 'string' && owner.cvUrl.trim().length > 0 ? owner.cvUrl.trim() : null

  return (
    <section aria-label={copy.hero.sectionAria} className="pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="grid items-center gap-8 md:grid-cols-[1.35fr_0.75fr] md:gap-10 lg:gap-14">
        <div className="order-2 md:order-1">
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-balance text-[var(--ink-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            {owner.fullName}
          </h1>

          <p translate="no" className="mt-2 text-sm font-medium text-[var(--ink-muted)] sm:text-[15px]">
            {owner.roleSubtitle}
          </p>

          <p className="mt-5 max-w-[58ch] text-[15px] leading-[1.7] text-pretty text-[var(--ink-secondary)] sm:text-base">
            {owner.heroIntro}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href="#proyek"
              className={`tactile-press inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] sm:min-h-9 ${focusRing}`}
            >
              <span>{copy.hero.viewProjects}</span>
              <ArrowDownIcon className="h-3.5 w-3.5" />
            </a>

            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`tactile-press inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] sm:min-h-9 ${focusRing}`}
              >
                <FileTextIcon className="h-3.5 w-3.5 text-[var(--ink-secondary)]" />
                <span>{copy.hero.viewCv}</span>
              </a>
            ) : null}

            <a
              href="#kontak"
              className={`inline-flex min-h-11 items-center justify-center px-2 text-sm text-[var(--ink-secondary)] underline decoration-[var(--border-strong)] transition-[color] duration-150 hover:text-[var(--ink-primary)] sm:min-h-9 ${focusRing}`}
            >
              {copy.hero.contactMe}
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2 md:justify-self-end">
          {showImage ? (
            <div className="photo-shadow aspect-[16/10] max-h-56 w-full overflow-hidden rounded-xl border border-[var(--border-line)] bg-[var(--bg-surface)] sm:max-h-68 md:aspect-[4/5] md:max-h-none md:max-w-[15rem] lg:max-w-[16.5rem]">
              <img
                src={imageSrc}
                alt={`${copy.hero.photoAltPrefix} ${owner.fullName}`}
                width={640}
                height={800}
                fetchPriority="high"
                onError={() => setFailedSrc(imageSrc)}
                className="h-full w-full object-cover object-[50%_30%]"
              />
            </div>
          ) : (
            <div className="flex aspect-[16/10] max-h-52 w-full flex-col items-center justify-center rounded-xl border border-[var(--border-line)] bg-[var(--bg-surface)] p-6 text-center md:aspect-[4/5] md:max-h-none md:max-w-[15rem] lg:max-w-[16.5rem]">
              <span
                translate="no"
                className="text-3xl font-semibold tracking-tight text-[var(--ink-primary)]"
              >
                {owner.initials}
              </span>
              <span className="mt-1.5 text-xs text-[var(--ink-muted)]">Palembang, Indonesia</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

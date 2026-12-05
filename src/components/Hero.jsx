import { useState } from 'react'

export function Hero({ owner }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const imageSrc =
    typeof owner.profileImage === 'string' && owner.profileImage.trim().length > 0
      ? owner.profileImage.trim()
      : null
  const showImage = imageSrc !== null && failedSrc !== imageSrc

  return (
    <section className="pt-14 pb-14 sm:pt-20 sm:pb-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="flex items-start justify-between gap-6">
          <p className="font-mono-spec text-xs text-[var(--ink-muted)]">
            Jurnal portofolio · {owner.statusTag}
          </p>

          {showImage ? (
            <img
              src={imageSrc}
              alt={`Foto profil ${owner.fullName}`}
              width={120}
              height={160}
              fetchPriority="high"
              onError={() => setFailedSrc(imageSrc)}
              className="h-40 w-[7.5rem] shrink-0 rounded-sm border border-[var(--border-strong)] object-cover object-[50%_35%]"
            />
          ) : (
            <span
              translate="no"
              aria-hidden="false"
              className="font-editorial flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[var(--accent-primary)] text-lg font-semibold tracking-wide text-[var(--accent-text)]"
            >
              {owner.initials}
            </span>
          )}
        </div>

        <h1 className="font-editorial mt-8 text-5xl font-semibold tracking-tight text-balance text-[var(--ink-primary)] sm:text-7xl sm:leading-[1.02]">
          {owner.fullName}
        </h1>

        <p className="font-editorial mt-6 max-w-[28ch] text-2xl leading-snug text-[var(--accent-text)] italic sm:text-3xl">
          Merancang titik temu proses bisnis, data, dan aplikasi.
        </p>

        <p className="mt-2 text-sm font-semibold text-[var(--ink-secondary)]">{owner.roleSubtitle}</p>

        <p className="font-editorial mt-8 max-w-[62ch] text-lg leading-[1.75] text-[var(--ink-secondary)]">
          {owner.heroIntro}
        </p>
      </div>
    </section>
  )
}

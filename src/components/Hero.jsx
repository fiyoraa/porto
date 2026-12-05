import { useState } from 'react'

export function Hero({ owner }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const imageSrc =
    typeof owner.profileImage === 'string' && owner.profileImage.trim().length > 0
      ? owner.profileImage.trim()
      : null
  const showImage = imageSrc !== null && failedSrc !== imageSrc

  return (
    <section className="pt-12 pb-14 sm:pt-16 sm:pb-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <p className="font-mono-spec text-xs text-[var(--accent-text)]">
          Jurnal portofolio · {owner.statusTag}
        </p>

        <h1 className="font-editorial mt-5 text-5xl font-semibold tracking-tight text-balance text-[var(--ink-primary)] sm:text-7xl lg:text-8xl lg:leading-[0.98]">
          {owner.fullName}
        </h1>

        <div className="mt-6 grid gap-3 sm:mt-8 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-10">
          <p className="font-editorial text-2xl leading-snug text-[var(--accent-text)] italic sm:text-4xl">
            Merancang titik temu proses bisnis, data, dan aplikasi.
          </p>
          <p className="text-sm font-semibold text-[var(--ink-secondary)] md:text-right">
            {owner.roleSubtitle}
          </p>
        </div>

        <figure className="mt-10 sm:mt-12">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] sm:aspect-[16/9]">
            {showImage ? (
              <img
                src={imageSrc}
                alt={`Foto profil ${owner.fullName}`}
                width={1200}
                height={675}
                fetchPriority="high"
                onError={() => setFailedSrc(imageSrc)}
                className="h-full w-full object-cover object-[50%_40%]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span
                  translate="no"
                  className="font-editorial text-8xl font-semibold tracking-wide text-[var(--accent-text)] sm:text-9xl"
                >
                  {owner.initials}
                </span>
              </div>
            )}
          </div>
          <figcaption className="font-mono-spec mt-3 flex flex-wrap justify-between gap-2 text-[11px] text-[var(--ink-muted)]">
            <span translate="no">Fig. 01 — {owner.fullName}</span>
            <span translate="no">{owner.location}</span>
          </figcaption>
        </figure>

        <p className="font-editorial mt-10 max-w-[64ch] text-xl leading-[1.7] text-[var(--ink-secondary)] sm:mt-12">
          {owner.heroIntro}
        </p>
      </div>
    </section>
  )
}

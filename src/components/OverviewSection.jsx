const SPEC_LABELS_ID = {
  Education: 'Pendidikan',
  'Core Focus': 'Fokus Utama',
  'Currently Exploring': 'Semester Ini',
  'Open For': 'Keperluan',
}

export function OverviewSection({ about }) {
  return (
    <section
      id="overview"
      className="scroll-mt-20 border-t border-[var(--border-line)] py-12 sm:py-16"
    >
      <h2 className="text-lg font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
        Tentang
      </h2>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
        <div className="space-y-4">
          {about.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="max-w-[62ch] text-[15px] leading-[1.7] text-pretty text-[var(--ink-secondary)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <dl className="divide-y divide-[var(--border-line)] border-y border-[var(--border-line)] md:grid md:grid-cols-2 md:gap-x-8 md:divide-y-0 lg:block lg:divide-y">
          {about.specs.map((spec) => {
            const showEducationGpa = spec.label === 'Education' && Boolean(about.showGpa)
            const displayLabel = SPEC_LABELS_ID[spec.label] ?? spec.label
            return (
              <div
                key={spec.label}
                className="grid gap-1 py-3 md:border-b md:border-[var(--border-line)] md:[&:nth-last-child(-n+2)]:border-b-0 lg:grid-cols-[7.5rem_1fr] lg:gap-4 lg:border-b-0"
              >
                <dt className="text-xs text-[var(--ink-muted)]">{displayLabel}</dt>
                <dd translate="no" className="text-[13.5px] leading-snug text-[var(--ink-primary)]">
                  {spec.value}
                  {showEducationGpa ? ` · IPK ${about.gpa}` : ''}
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}

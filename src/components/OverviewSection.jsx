const SPEC_LABELS_ID = {
  Education: 'Pendidikan',
  'Core Focus': 'Fokus Utama',
  'Currently Exploring': 'Semester Ini',
  'Open For': 'Terbuka Untuk',
}

export function OverviewSection({ about }) {
  return (
    <section
      id="overview"
      className="scroll-mt-24 border-t border-[var(--border-line)] pt-16 pb-16 sm:pt-20 sm:pb-20"
    >
      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-balance text-[var(--ink-primary)] sm:text-3xl">
        Tentang
      </h2>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <div className="space-y-4">
          {about.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="max-w-[65ch] text-base leading-relaxed text-[var(--ink-secondary)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <dl className="divide-y divide-[var(--border-line)] border-y border-[var(--border-line)]">
          {about.specs.map((spec) => {
            const showEducationGpa = spec.label === 'Education' && Boolean(about.showGpa)
            const displayLabel = SPEC_LABELS_ID[spec.label] ?? spec.label
            return (
              <div
                key={spec.label}
                className="grid gap-1 py-3.5 sm:grid-cols-[8.5rem_1fr] sm:gap-4"
              >
                <dt className="text-xs font-medium text-[var(--ink-muted)]">{displayLabel}</dt>
                <dd translate="no" className="text-sm text-[var(--ink-primary)]">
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

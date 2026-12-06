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
      className="scroll-mt-20 border-t border-[var(--border-line)] py-12 sm:py-16 lg:py-20"
    >
      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-balance text-[var(--ink-primary)] sm:text-3xl">
        Tentang
      </h2>

      {/* Mobile: 1-col stack; Tablet: prose + 2x2 fact grid; Desktop: 2-col side-by-side */}
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <div className="space-y-4">
          {about.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="max-w-[65ch] text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-base"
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
                className="grid gap-1 py-3.5 md:border-b md:border-[var(--border-line)] md:[&:nth-last-child(-n+2)]:border-b-0 lg:grid-cols-[8.5rem_1fr] lg:gap-4 lg:border-b-0"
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

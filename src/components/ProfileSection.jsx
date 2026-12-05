export function ProfileSection({ about }) {
  return (
    <section
      id="profil"
      className="scroll-mt-8 border-t border-[var(--border-strong)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="font-editorial text-3xl font-semibold tracking-tight text-balance text-[var(--ink-primary)] sm:text-4xl">
          Profil
        </h2>

        <div className="mt-6 space-y-5">
          {about.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="font-editorial max-w-[62ch] text-lg leading-[1.75] text-[var(--ink-secondary)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <dl className="mt-10 divide-y divide-dashed divide-[var(--border-line)] border-y border-[var(--border-line)]">
          {about.specs.map((spec) => {
            const withGpa = spec.label === 'Education' && Boolean(about.showGpa)
            return (
              <div
                key={spec.label}
                className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-6"
              >
                <dt translate="no" className="font-mono-spec text-xs font-semibold text-[var(--ink-muted)]">
                  {spec.label}
                </dt>
                <dd className="text-sm font-medium text-[var(--ink-primary)]">
                  {spec.value}
                  {withGpa ? ` · GPA ${about.gpa}` : ''}
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}

export function AboutSection({ about }) {
  return (
    <section
      id="tentang"
      className="scroll-mt-24 border-b border-[var(--border-line)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-baseline gap-3">
          <span translate="no" className="font-mono-spec text-xs font-semibold text-[var(--accent-text)]">
            01 //
          </span>
          <h2 className="font-editorial text-3xl font-semibold tracking-tight text-balance text-[var(--ink-primary)] sm:text-4xl">
            Tentang Saya
          </h2>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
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

          <div className="grid gap-3.5 sm:grid-cols-2">
            {about.specs.map((spec) => {
              const showEducationGpa = spec.label === 'Education' && Boolean(about.showGpa)
              return (
                <div
                  key={spec.label}
                  className="rounded-md border border-[var(--border-line)] border-l-[3px] border-l-[var(--accent-primary)] bg-[var(--bg-elevated)] p-4"
                >
                  <p
                    translate="no"
                    className="font-mono-spec text-[11px] font-semibold text-[var(--ink-muted)]"
                  >
                    {spec.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-snug font-medium text-[var(--ink-primary)]">
                    {spec.value}
                    {showEducationGpa ? ` · GPA ${about.gpa}` : ''}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

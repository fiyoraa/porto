export function OverviewSection({ about }) {
  const educationSpec = about.specs.find((s) => s.label === 'Education')
  const exploringSpec = about.specs.find((s) => s.label === 'Currently Exploring')
  const openForSpec = about.specs.find((s) => s.label === 'Open For')

  const exploringItems = exploringSpec
    ? exploringSpec.value.split(',').map((item) => item.trim())
    : []

  return (
    <section id="overview" className="scroll-mt-24 pt-4">
      <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
        {/* Left Bento: Profile Overview */}
        <article className="bento-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              translate="no"
              className="font-mono-spec text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase"
            >
              Profile Overview
            </h2>
            {educationSpec ? (
              <span className="font-mono-spec text-xs text-[var(--ink-muted)]">
                {educationSpec.value}
                {about.showGpa ? ` · GPA ${about.gpa}` : ''}
              </span>
            ) : null}
          </div>

          <div className="mt-4 space-y-3.5">
            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="max-w-[65ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </article>

        {/* Right Bento: Active Semester 5 Focus & Availability */}
        <aside className="bento-card flex flex-col justify-between gap-6 p-6 sm:p-8">
          <div>
            <p
              translate="no"
              className="font-mono-spec text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase"
            >
              Currently Exploring · Sem. 05
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              Mata kuliah dan area pengembangan sistem yang sedang aktif didalami semester ini:
            </p>
            <ul className="mt-3.5 flex flex-wrap gap-2">
              {exploringItems.map((item) => (
                <li
                  key={item}
                  translate="no"
                  className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-tint)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-text)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {openForSpec ? (
            <div className="rounded-xl border border-[var(--border-line)] bg-[var(--bg-elevated)] p-4">
              <p
                translate="no"
                className="font-mono-spec text-[11px] font-semibold text-[var(--ink-muted)] uppercase"
              >
                Availability
              </p>
              <p translate="no" className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
                {openForSpec.value}
              </p>
            </div>
          ) : null}
        </aside>
      </div>
    </section>
  )
}

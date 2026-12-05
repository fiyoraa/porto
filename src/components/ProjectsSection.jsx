import { ArrowUpRightIcon } from './Icons.jsx'

const LINK_LABELS = [
  { key: 'demo', label: 'Live Preview' },
  { key: 'repo', label: 'Repository' },
  { key: 'doc', label: 'Documentation' },
]

function getActiveLinks(links) {
  if (!links || typeof links !== 'object') {
    return []
  }
  const items = []
  for (const entry of LINK_LABELS) {
    const raw = links[entry.key]
    if (typeof raw === 'string' && raw.trim().length > 0) {
      items.push({ key: entry.key, label: entry.label, url: raw.trim() })
    }
  }
  return items
}

export function ProjectsSection({ projects }) {
  return (
    <section
      id="proyek"
      className="scroll-mt-24 border-b border-[var(--border-line)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-baseline gap-3">
          <span
            translate="no"
            className="font-mono-spec text-xs font-semibold text-[var(--accent-text)]"
          >
            03 //
          </span>
          <h2 className="font-editorial text-3xl font-semibold tracking-tight text-balance text-[var(--ink-primary)] sm:text-4xl">
            Proyek Pilihan
          </h2>
        </div>

        <p className="mt-2 max-w-[64ch] text-sm text-[var(--ink-secondary)] sm:text-base">
          Rangkuman eksplorasi dan studi kasus perkuliahan Sistem Informasi—mulai dari perancangan
          skema data, logika pemrograman, hingga spesifikasi kebutuhan sistem.
        </p>

        <div className="mt-10 divide-y divide-[var(--border-line)]">
          {projects.map((project) => {
            const activeLinks = getActiveLinks(project.links)

            return (
              <article
                key={project.id}
                className="grid gap-7 py-10 first:pt-2 last:pb-2 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-10"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      translate="no"
                      className="font-mono-spec text-xs font-semibold text-[var(--accent-text)]"
                    >
                      {project.code}
                    </span>
                    <span
                      translate="no"
                      className="font-mono-spec text-xs text-[var(--ink-muted)]"
                    >
                      {project.category}
                    </span>
                  </div>

                  <h3
                    translate="no"
                    className="font-editorial mt-2 text-2xl font-semibold tracking-tight text-balance text-[var(--ink-primary)] sm:text-[1.7rem]"
                  >
                    {project.title}
                  </h3>

                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        translate="no"
                        className="font-mono-spec rounded border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent-text)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {project.description}
                  </p>

                  {activeLinks.length > 0 ? (
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      {activeLinks.map((item, idx) => (
                        <a
                          key={item.key}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            idx === 0
                              ? 'inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] transition-[background-color] duration-150 hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'
                              : 'inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-[border-color,color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'
                          }
                        >
                          <span translate="no">{item.label}</span>
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="blueprint-panel rounded-lg p-5 sm:p-6">
                  <p
                    translate="no"
                    className="font-mono-spec border-b border-dashed border-[var(--border-line)] pb-2.5 text-[11px] font-semibold text-[var(--ink-muted)]"
                  >
                    SYSTEM HIGHLIGHTS
                  </p>
                  <ul className="mt-3.5 space-y-3">
                    {project.highlights.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-primary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-[var(--accent-primary)]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

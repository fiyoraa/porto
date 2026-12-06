import { ArrowUpRightIcon } from './Icons.jsx'

const LINK_LABELS = [
  { key: 'demo', label: 'Live Preview' },
  { key: 'repo', label: 'Repository' },
  { key: 'doc', label: 'Documentation' },
]

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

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
    <section id="proyek" className="scroll-mt-24 pt-10">
      <div>
        <p
          translate="no"
          className="font-mono-spec text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase"
        >
          Academic &amp; System Portfolio
        </p>
        <h2
          translate="no"
          className="mt-1 text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
        >
          Selected Projects
        </h2>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const activeLinks = getActiveLinks(project.links)

          return (
            <article
              key={project.id}
              className="bento-card flex flex-col justify-between p-6 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    translate="no"
                    className="font-mono-spec text-xs font-semibold text-[var(--accent-text)]"
                  >
                    {project.code}
                  </span>
                  <span
                    translate="no"
                    className="font-mono-spec truncate text-[11px] text-[var(--ink-muted)]"
                  >
                    {project.category}
                  </span>
                </div>

                <h3
                  translate="no"
                  className="mt-3 text-lg font-bold tracking-tight text-balance text-[var(--ink-primary)]"
                >
                  {project.title}
                </h3>

                <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[var(--border-line)] pt-4">
                  {project.highlights.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-[var(--border-line)] pt-4">
                <ul className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      translate="no"
                      className="font-mono-spec rounded-md border border-[var(--border-line)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-primary)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {activeLinks.length > 0 ? (
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {activeLinks.map((item, idx) => (
                      <a
                        key={item.key}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          idx === 0
                            ? `inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent-contrast)] transition-[background-color] duration-150 hover:bg-[var(--accent-hover)] ${focusRing}`
                            : `inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-[border-color,color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] ${focusRing}`
                        }
                      >
                        <span translate="no">{item.label}</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

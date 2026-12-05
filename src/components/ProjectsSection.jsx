import { useState } from 'react'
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
  const [openId, setOpenId] = useState(projects.length > 0 ? projects[0].id : null)

  return (
    <section
      id="proyek"
      className="scroll-mt-8 border-t border-[var(--border-strong)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h2 className="font-editorial text-3xl font-semibold tracking-tight text-balance text-[var(--ink-primary)] sm:text-4xl">
          Arsip Proyek
        </h2>
        <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
          Studi kasus dari perkuliahan. Klik satu baris untuk membuka catatannya.
        </p>

        <ul className="mt-8 divide-y divide-[var(--border-line)] border-y border-[var(--border-line)]">
          {projects.map((project) => {
            const isOpen = openId === project.id
            const panelId = `panel-${project.id}`
            const activeLinks = getActiveLinks(project.links)

            return (
              <li key={project.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId((prev) => (prev === project.id ? null : project.id))}
                    className={`flex w-full cursor-pointer items-baseline gap-4 py-5 text-left transition-[background-color] duration-150 hover:bg-[var(--accent-tint)] ${focusRing}`}
                  >
                    <span translate="no" className="font-mono-spec w-12 shrink-0 pl-1 text-xs font-semibold text-[var(--accent-text)]">
                      {project.code}
                    </span>
                    <span translate="no" className="font-editorial min-w-0 flex-1 text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                      {project.title}
                    </span>
                    <span aria-hidden="true" className="font-mono-spec shrink-0 pr-2 text-lg text-[var(--accent-primary)]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>

                {isOpen ? (
                  <div id={panelId} className="pb-8 pl-1 sm:pl-16">
                    <p translate="no" className="font-mono-spec text-xs text-[var(--ink-muted)]">
                      {project.category}
                    </p>

                    <ul className="mt-3 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          translate="no"
                          className="font-mono-spec rounded-sm border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2 py-0.5 text-xs font-medium text-[var(--accent-text)]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <p className="font-editorial mt-4 max-w-[62ch] text-lg leading-[1.7] text-[var(--ink-secondary)]">
                      {project.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-l-2 border-[var(--accent-primary)] pl-4">
                      {project.highlights.map((point, idx) => (
                        <li key={idx} className="max-w-[62ch] text-sm leading-relaxed text-[var(--ink-primary)]">
                          {point}
                        </li>
                      ))}
                    </ul>

                    {activeLinks.length > 0 ? (
                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        {activeLinks.map((item) => (
                          <a
                            key={item.key}
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-text)] underline decoration-[var(--accent-border)] underline-offset-4 transition-[color] duration-150 hover:text-[var(--accent-hover)] ${focusRing}`}
                          >
                            <span translate="no">{item.label}</span>
                            <ArrowUpRightIcon className="h-3.5 w-3.5" />
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

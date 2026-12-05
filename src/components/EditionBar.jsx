export function EditionBar({ owner }) {
  return (
    <div
      id="top"
      className="border-b border-[var(--border-line)] bg-[var(--bg-surface)]"
    >
      <div className="font-mono-spec mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2.5 text-[11px] text-[var(--ink-muted)] sm:px-8">
        <span translate="no">Edisi Semester 05 · {owner.location}</span>
        <span translate="no">Information Systems · MDP</span>
      </div>
    </div>
  )
}

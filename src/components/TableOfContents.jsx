import { useEffect, useState } from 'react'

// Right-hand "On this page" list with scroll-spy, ported from the
// original IntersectionObserver logic. `headings` is [{ id, label }].
export default function TableOfContents({ headings }) {
  const [activeId, setActiveId] = useState(headings[0]?.id)

  useEffect(() => {
    setActiveId(headings[0]?.id)
    const targets = headings
      .map((h) => document.getElementById(h.id))
      .filter(Boolean)
    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-100px 0px -70% 0px', threshold: 0 },
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [headings])

  return (
    <aside className="sticky top-[60px] h-[calc(100vh-60px)] w-[220px] flex-shrink-0 overflow-y-auto px-5 py-11 xl:w-[250px] max-[1080px]:hidden">
      <div className="mb-3.5 text-xs font-bold uppercase tracking-[0.05em] text-muted">
        On this page
      </div>
      {headings.map((h) => (
        <a
          key={h.id}
          href={`#${h.id}`}
          className={`block border-l-2 py-1.5 pl-3.5 text-[13px] transition-colors ${
            activeId === h.id
              ? 'border-accent font-semibold text-accent'
              : 'border-border-soft text-secondary hover:text-primary'
          }`}
        >
          {h.label}
        </a>
      ))}
    </aside>
  )
}

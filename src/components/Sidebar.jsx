import { NavLink } from 'react-router-dom'
import { navTree } from '../data/nav.js'
import NavSection from './NavSection.jsx'

// Filters the nav tree by the search query, mirroring the original
// behavior: a section shows if its label matches or any item matches,
// and matching sections are force-expanded.
function filterTree(query) {
  const q = query.trim().toLowerCase()
  if (!q) return navTree.map((s) => ({ section: s, forceOpen: false }))

  const result = []
  for (const s of navTree) {
    if (s.type === 'top') continue // hide the standalone top link while searching
    const items = s.items.filter((i) => i.label.toLowerCase().includes(q))
    const labelMatch = s.label.toLowerCase().includes(q)
    if (items.length > 0) {
      result.push({ section: { ...s, items }, forceOpen: true })
    } else if (labelMatch) {
      result.push({ section: s, forceOpen: false })
    }
  }
  return result
}

export default function Sidebar({ open, query, onNavigate }) {
  const entries = filterTree(query)

  return (
    <aside
      className={`sticky top-[60px] h-[calc(100vh-60px)] w-[264px] flex-shrink-0 overflow-y-auto border-r border-border px-3.5 pb-10 pt-7 xl:w-[288px] max-[840px]:fixed max-[840px]:left-0 max-[840px]:top-[60px] max-[840px]:z-40 max-[840px]:bg-bg max-[840px]:shadow-[0_0_0_1px_var(--border)] max-[840px]:transition-transform max-[840px]:duration-200 ${
        open ? 'max-[840px]:translate-x-0' : 'max-[840px]:-translate-x-[110%]'
      }`}
    >
      <nav>
        {entries.map(({ section, forceOpen }) =>
          section.type === 'top' ? (
            <NavLink
              key={section.label}
              to={section.to}
              end
              onClick={onNavigate}
              className={({ isActive }) =>
                `mb-1.5 block rounded-md px-3 py-1.5 text-[13.5px] font-semibold hover:bg-elevated ${
                  isActive ? 'text-accent' : 'text-primary'
                }`
              }
            >
              {section.label}
            </NavLink>
          ) : (
            <NavSection
              key={section.label}
              section={section}
              forceOpen={forceOpen}
              onNavigate={onNavigate}
            />
          ),
        )}
      </nav>
    </aside>
  )
}

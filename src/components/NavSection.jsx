import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ChevronIcon } from './icons.jsx'

function NavItem({ item, onNavigate }) {
  const base =
    'block rounded-md px-3 py-1.5 text-[13px] my-px transition-colors'
  if (item.to) {
    return (
      <NavLink
        to={item.to}
        end={item.to === '/'}
        onClick={onNavigate}
        className={({ isActive }) =>
          `${base} ${
            isActive
              ? 'bg-accent-soft font-semibold text-accent'
              : 'text-secondary hover:bg-elevated hover:text-primary'
          }`
        }
      >
        {item.label}
      </NavLink>
    )
  }
  return (
    <a href={item.href} className={`${base} text-secondary hover:bg-elevated hover:text-primary`}>
      {item.label}
    </a>
  )
}

export default function NavSection({ section, forceOpen, onNavigate }) {
  const [open, setOpen] = useState(Boolean(section.defaultOpen))
  const expanded = forceOpen || open

  return (
    <div className="mb-0.5">
      <button
        className="flex w-full items-center justify-between rounded-md px-3 py-1.5 text-[13.5px] font-semibold text-primary hover:bg-elevated"
        aria-expanded={expanded}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{section.label}</span>
        <ChevronIcon
          className={`flex-shrink-0 text-muted transition-transform duration-200 ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className="ml-[22px] flex flex-col overflow-hidden border-l border-border-soft pl-3 transition-[max-height] duration-200 ease-in-out"
        style={{ maxHeight: expanded ? 420 : 0 }}
      >
        {section.items.map((item) => (
          <NavItem key={item.label} item={item} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  )
}

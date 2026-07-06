import { Link } from 'react-router-dom'
import { useTheme } from '../theme/ThemeProvider.jsx'
import { MenuIcon, SearchIcon, GitHubIcon, MoonIcon, SunIcon } from './icons.jsx'

export default function Topbar({ query, onQueryChange, onMenuToggle, searchInputRef }) {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-[60px] items-center gap-4 border-b border-border bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] px-5 backdrop-blur-[10px]">
      <div className="flex items-center gap-3.5">
        <button
          className="hidden items-center justify-center rounded-md p-1.5 text-secondary max-[840px]:flex"
          aria-label="Toggle navigation"
          onClick={onMenuToggle}
        >
          <MenuIcon />
        </button>
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-[7px] bg-gradient-to-br from-accent to-accent-hover font-mono text-[13px] font-bold text-[#04120f]">
            &gt;_
          </span>
          <span className="whitespace-nowrap font-mono text-[15px] font-semibold text-primary">
            saugat<span className="text-accent">/docs</span>
          </span>
        </Link>
      </div>

      <label className="mx-auto flex max-w-[420px] flex-1 items-center gap-2 rounded-lg border border-border bg-elevated px-3 py-2 text-muted max-[840px]:hidden">
        <SearchIcon />
        <input
          ref={searchInputRef}
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search docs..."
          className="min-w-0 flex-1 border-none bg-transparent text-sm text-primary outline-none placeholder:text-muted"
        />
        <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px] text-muted">
          Ctrl K
        </kbd>
      </label>

      <div className="flex items-center gap-1.5">
        <a
          className="flex h-[34px] w-[34px] items-center justify-center rounded-[7px] text-secondary hover:bg-elevated hover:text-primary"
          href="#"
          aria-label="GitHub"
          title="GitHub"
        >
          <GitHubIcon />
        </a>
        <button
          className="flex h-[34px] w-[34px] items-center justify-center rounded-[7px] text-secondary hover:bg-elevated hover:text-primary"
          aria-label="Toggle color theme"
          onClick={toggleTheme}
        >
          {isLight ? <MoonIcon /> : <SunIcon />}
        </button>
      </div>
    </header>
  )
}

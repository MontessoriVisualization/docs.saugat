import { useState, useRef, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Topbar from './Topbar.jsx'
import Sidebar from './Sidebar.jsx'

export default function Layout() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [query, setQuery] = useState('')
  const searchRef = useRef(null)
  const location = useLocation()

  // Ctrl/Cmd+K focuses the search box, ported from the original script.
  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setDrawerOpen(false)
  }, [location.pathname])

  const closeDrawer = () => setDrawerOpen(false)

  return (
    <>
      <Topbar
        query={query}
        onQueryChange={setQuery}
        onMenuToggle={() => setDrawerOpen((o) => !o)}
        searchInputRef={searchRef}
      />

      {drawerOpen && (
        <div
          onClick={closeDrawer}
          className="fixed inset-x-0 bottom-0 top-[60px] z-[39] hidden bg-black/50 max-[840px]:block"
          aria-hidden="true"
        />
      )}

      <div className="mx-auto flex max-w-[1600px] items-start pt-[60px]">
        <Sidebar open={drawerOpen} query={query} onNavigate={closeDrawer} />
        <Outlet />
      </div>
    </>
  )
}

import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import PublicNavbar from './PublicNavbar'
import Footer from './Footer'

// Scrolls to #features etc. after navigating, and to top on normal page changes.
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView(); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
}

export default function PublicLayout() {
  useScrollOnNavigate()
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1"><Outlet /></main>
      <Footer />
    </div>
  )
}

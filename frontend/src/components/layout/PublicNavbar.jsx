import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from '../common/Logo'
import { useAuth } from '../../context/AuthContext'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/#features' },
  { label: 'VS Code Extension', to: '/extension' },
  { label: 'How It Works', to: '/#how-it-works' },
]

export default function PublicNavbar() {
  const [open, setOpen] = useState(false)
  const { isAuthenticated } = useAuth()
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end
              className={({ isActive }) =>
                `rounded-md px-3 py-1.5 text-sm transition-colors hover:text-fg ${
                  isActive && !link.to.includes('#') ? 'text-fg' : 'text-dim'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn btn-primary btn-sm">Open dashboard</Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Get started</Link>
            </>
          )}
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg text-dim hover:text-fg md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-canvas md:hidden">
          <nav className="container-page flex flex-col gap-1 py-3" aria-label="Mobile">
            {links.map((link) => (
              <Link key={link.label} to={link.to} onClick={close} className="rounded-md px-2 py-2.5 text-sm text-dim hover:text-fg">
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2">
              {isAuthenticated ? (
                <Link to="/dashboard" onClick={close} className="btn btn-primary flex-1">Open dashboard</Link>
              ) : (
                <>
                  <Link to="/login" onClick={close} className="btn btn-secondary flex-1">Login</Link>
                  <Link to="/register" onClick={close} className="btn btn-primary flex-1">Get started</Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

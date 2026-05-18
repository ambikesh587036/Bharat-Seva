import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import DarkModeToggle from './DarkModeToggle'
import AnimatedLogo from './AnimatedLogo'
import { useSearch } from '../context/SearchContext'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/students', label: 'Students' },
  { to: '/#categories', label: 'Categories' },
]

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-white/20 text-white'
      : 'text-white/80 hover:bg-white/10 hover:text-white'
  }`

export default function Navbar({ onOpenHub }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { setQuery } = useSearch()
  const { user, isAuthenticated, openAuth, logout } = useAuth()

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-50 border-b border-white/10 bg-navy/90 backdrop-blur-lg dark:border-slate-700/50 dark:bg-slate-900/90"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" onClick={() => setQuery('')} className="group flex shrink-0 items-center gap-2 sm:gap-3">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <AnimatedLogo size={40} />
          </motion.div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold leading-tight text-white group-hover:text-saffron transition">
              Bharat Seva
            </p>
            <p className="text-xs text-white/60">Government Services Hub</p>
          </div>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenHub}
            className="hidden items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs font-semibold text-white backdrop-blur-sm sm:flex sm:text-sm"
          >
            <span>📋</span> My Hub
          </motion.button>

          {isAuthenticated ? (
            <div className="hidden items-center gap-2 md:flex">
              <span className="max-w-[100px] truncate text-xs text-white/80 lg:max-w-[140px]">
                Hi, {user.name.split(' ')[0]}
              </span>
              <button
                type="button"
                onClick={logout}
                className="rounded-lg border border-white/20 px-2.5 py-1.5 text-xs text-white/90 hover:bg-white/10"
              >
                Logout
              </button>
            </div>
          ) : (
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openAuth('login')}
              className="hidden rounded-lg bg-gradient-to-r from-saffron to-orange-600 px-3 py-1.5 text-xs font-semibold text-white shadow md:inline-flex sm:text-sm"
            >
              Sign In
            </motion.button>
          )}

          <DarkModeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white lg:hidden"
            aria-label="Menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={linkClass}
                  end={link.to === '/'}
                >
                  {link.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => {
                  onOpenHub()
                  setMenuOpen(false)
                }}
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-white/80 hover:bg-white/10"
              >
                📋 My Hub
              </button>
              {!isAuthenticated && (
                <button
                  type="button"
                  onClick={() => {
                    openAuth('login')
                    setMenuOpen(false)
                  }}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium text-saffron hover:bg-white/10"
                >
                  Sign In
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

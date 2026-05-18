import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useUserActivity } from '../context/UserActivityContext'
import { useServiceAccess } from '../context/ServiceAccessContext'
import { categories } from '../data/categories'

const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]))

function ServiceListItem({ service, onOpen }) {
  const cat = categoryMap[service.category]
  return (
    <motion.button
      type="button"
      whileHover={{ x: 4 }}
      onClick={() => onOpen(service)}
      className="flex w-full items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2.5 text-left transition hover:border-saffron hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:hover:border-saffron"
    >
      <span className="text-lg">{cat?.icon}</span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
          {service.title}
        </p>
        <p className="truncate text-xs text-slate-500">{service.ministry}</p>
      </div>
      <span className="text-saffron">↗</span>
    </motion.button>
  )
}

function Section({ title, icon, items, emptyText, onOpen }) {
  return (
    <div className="mb-6">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-500">
        <span>{icon}</span> {title}
      </h3>
      {items.length === 0 ? (
        <p className="rounded-xl bg-slate-50 px-3 py-4 text-center text-xs text-slate-400 dark:bg-slate-800">
          {emptyText}
        </p>
      ) : (
        <div className="space-y-2">
          {items.map((s) => (
            <ServiceListItem key={s.id} service={s} onOpen={onOpen} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function SideDrawer({ open, onClose }) {
  const { user, isAuthenticated, openAuth, logout } = useAuth()
  const { favoriteServices, historyServices, mostVisitedServices } = useUserActivity()
  const { requestServiceAccess } = useServiceAccess()

  const handleOpen = (service) => {
    requestServiceAccess(service)
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 z-[61] flex h-full w-full max-w-sm flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-700">
              <div>
                <h2 className="font-bold text-slate-900 dark:text-white">My Hub</h2>
                <p className="text-xs text-slate-500">Favorites · History · Visits</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close panel"
              >
                ✕
              </button>
            </div>

            <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-700">
              {isAuthenticated ? (
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{user.name}</p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={logout}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => openAuth('login')}
                  className="w-full rounded-xl bg-gradient-to-r from-saffron to-orange-600 py-2.5 text-sm font-semibold text-white"
                >
                  Sign In
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              <Section
                title="Favorites"
                icon="⭐"
                items={favoriteServices}
                emptyText="Tap ♥ on any service card to save favorites"
                onOpen={handleOpen}
              />
              <Section
                title="Recently Visited"
                icon="🕐"
                items={historyServices}
                emptyText="Open a service after signing in to see history"
                onOpen={handleOpen}
              />
              <Section
                title="Most Visited"
                icon="🔥"
                items={mostVisitedServices}
                emptyText="Your top portals will appear here"
                onOpen={handleOpen}
              />
            </div>

            <div className="border-t border-slate-200 p-4 dark:border-slate-700">
              <Link
                to="/services"
                onClick={onClose}
                className="block rounded-xl bg-navy py-2.5 text-center text-sm font-semibold text-white dark:bg-indigo-700"
              >
                Browse All Services
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

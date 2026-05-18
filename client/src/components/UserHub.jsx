import { motion } from 'framer-motion'
import { useUserActivity } from '../context/UserActivityContext'
import { useServiceAccess } from '../context/ServiceAccessContext'
import { categories } from '../data/categories'

const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]))

function HubStrip({ title, emoji, services }) {
  const { requestServiceAccess } = useServiceAccess()
  if (services.length === 0) return null

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div className="mb-6 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-indigo-700 text-xl shadow-lg">
            {emoji}
          </span>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h2>
        </motion.div>

        <div className="flex gap-4 overflow-x-auto pb-2">
          {services.map((service, i) => {
            const cat = categoryMap[service.category]
            return (
              <motion.button
                key={service.id}
                type="button"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -6, scale: 1.03 }}
                onClick={() => requestServiceAccess(service)}
                className="min-w-[220px] shrink-0 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-md hover:border-saffron hover:shadow-xl dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-2xl">{cat?.icon}</span>
                  <span className="text-xs font-medium text-saffron">Open ↗</span>
                </div>
                <p className="font-semibold text-slate-900 dark:text-white">{service.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-slate-500">{service.ministry}</p>
              </motion.button>
            )
          })}
        </div>
      </div>
    </motion.section>
  )
}

export default function UserHub() {
  const { favoriteServices, historyServices, mostVisitedServices } = useUserActivity()
  const hasAny =
    favoriteServices.length > 0 ||
    historyServices.length > 0 ||
    mostVisitedServices.length > 0

  if (!hasAny) {
    return (
      <section className="border-y border-slate-200 bg-gradient-to-r from-slate-50 via-white to-slate-50 py-12 dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <p className="text-3xl">⭐ 🕐 🔥</p>
          <h2 className="mt-3 text-xl font-bold text-slate-800 dark:text-white">Your Personal Hub</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Sign in and open services to build favorites, history, and most visited. Open{' '}
            <strong>My Hub</strong> from the header anytime.
          </p>
        </div>
      </section>
    )
  }

  return (
    <motion.div className="bg-gradient-to-b from-slate-50 to-white dark:from-slate-900/80 dark:to-slate-950">
      <HubStrip title="Most Visited" emoji="🔥" services={mostVisitedServices} />
      <HubStrip title="Favorites" emoji="⭐" services={favoriteServices} />
      <HubStrip title="Recently Visited" emoji="🕐" services={historyServices} />
    </motion.div>
  )
}

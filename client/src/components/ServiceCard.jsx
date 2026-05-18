import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { categories } from '../data/categories'
import { useUserActivity } from '../context/UserActivityContext'
import { useServiceAccess } from '../context/ServiceAccessContext'

const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]))

export default function ServiceCard({ service, index = 0 }) {
  const cat = categoryMap[service.category]
  const { isFavorite, toggleFavorite } = useUserActivity()
  const { requestServiceAccess } = useServiceAccess()
  const [fav, setFav] = useState(() => isFavorite(service.id))

  useEffect(() => {
    setFav(isFavorite(service.id))
  }, [isFavorite, service.id])

  const handleFavorite = (e) => {
    e.stopPropagation()
    toggleFavorite(service.id)
    setFav(!fav)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 8) * 0.05, duration: 0.4 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800"
    >
      <motion.div
        className={`h-1.5 bg-gradient-to-r ${cat?.gradient ?? 'from-slate-500 to-slate-600'}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        style={{ originX: 0 }}
      />

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-start justify-between gap-2">
          <motion.span className="text-2xl" whileHover={{ scale: 1.15, rotate: 5 }}>
            {cat?.icon}
          </motion.span>
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              onClick={handleFavorite}
              whileTap={{ scale: 1.3 }}
              aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
              className={`text-lg ${fav ? 'text-red-500' : 'text-slate-300 hover:text-red-400'}`}
            >
              {fav ? '♥' : '♡'}
            </motion.button>
            <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-medium capitalize text-slate-600 dark:bg-slate-700 dark:text-slate-300">
              {service.category}
            </span>
          </div>
        </div>

        <h3 className="mb-2 text-lg font-bold text-slate-900 group-hover:text-navy dark:text-white dark:group-hover:text-saffron">
          {service.title}
        </h3>
        <p className="mb-1 flex-1 text-sm text-slate-600 dark:text-slate-400">{service.description}</p>
        <p className="mb-4 text-xs text-slate-400">{service.ministry}</p>

        {service.tags?.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-1">
            {service.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <motion.button
          type="button"
          onClick={() => requestServiceAccess(service)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy to-indigo-700 px-4 py-2.5 text-sm font-semibold text-white shadow-md"
        >
          Open Official Portal
          <span aria-hidden>↗</span>
        </motion.button>
      </div>
    </motion.article>
  )
}

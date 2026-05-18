import { motion, AnimatePresence } from 'framer-motion'
import ServiceCard from './ServiceCard'

export default function ServicesGrid({ services, title, subtitle }) {
  if (services.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="py-16 text-center"
      >
        <p className="text-5xl">🔍</p>
        <p className="mt-4 text-lg font-medium text-slate-700 dark:text-slate-300">
          No services match your search
        </p>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Try: Aadhaar, PAN, Passport, GST, IRCTC, or Voter ID
        </p>
      </motion.div>
    )
  }

  return (
    <section className="py-12 sm:py-16">
      <motion.div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 text-center"
          >
            {title && (
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-slate-600 dark:text-slate-400">{subtitle}</p>
            )}
          </motion.div>
        )}

        <motion.div
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
              >
                <ServiceCard service={service} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  )
}

import { motion, AnimatePresence } from 'framer-motion'
import { useServiceAccess } from '../context/ServiceAccessContext'
import { categories } from '../data/categories'

const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]))

export default function ServiceGateModal() {
  const { gateOpen, pendingService, cancelGate, promptLogin, promptSignup } =
    useServiceAccess()

  if (!gateOpen || !pendingService) return null

  const cat = categoryMap[pendingService.category]

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[70] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          onClick={cancelGate}
        />
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 22 }}
          className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-slate-900"
        >
          <div className={`h-2 bg-gradient-to-r ${cat?.gradient ?? 'from-navy to-indigo-700'}`} />

          <motion.div className="p-6 sm:p-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.1 }}
              className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-3xl dark:bg-slate-800"
            >
              {cat?.icon}
            </motion.div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Sign in to continue
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              You are about to visit{' '}
              <strong className="text-navy dark:text-saffron">{pendingService.title}</strong>.
              Create a free account or sign in to access this official government portal.
            </p>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-800">
              <p className="font-medium text-slate-800 dark:text-white">{pendingService.ministry}</p>
              <p className="mt-1 truncate text-slate-500">{pendingService.url}</p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={promptSignup}
                className="flex-1 rounded-xl bg-gradient-to-r from-saffron to-orange-600 py-3 font-semibold text-white shadow-md"
              >
                Sign Up — It&apos;s free
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={promptLogin}
                className="flex-1 rounded-xl border-2 border-navy py-3 font-semibold text-navy dark:border-indigo-400 dark:text-indigo-300"
              >
                Sign In
              </motion.button>
            </div>

            <button
              type="button"
              onClick={cancelGate}
              className="mt-4 w-full text-center text-sm text-slate-500 hover:underline"
            >
              Not now — browse more services
            </button>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

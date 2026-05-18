import { motion } from 'framer-motion'
import SearchBar from './SearchBar'
import QuickSevaChips from './QuickSevaChips'
import AnimatedLogo from './AnimatedLogo'
import { useSearch } from '../context/SearchContext'
import { services } from '../data/services'

export default function Hero() {
  const { isSearching } = useSearch()

  return (
    <section className="gradient-hero relative overflow-hidden px-4 py-12 sm:py-20">
      <motion.div
        className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-saffron/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-india-green/20 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.2, 0.4] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Floating icons */}
      {['📄', '🏥', '💼', '🌾'].map((icon, i) => (
        <motion.span
          key={icon}
          className="pointer-events-none absolute text-2xl opacity-20"
          style={{ left: `${15 + i * 22}%`, top: `${20 + (i % 2) * 40}%` }}
          animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
        >
          {icon}
        </motion.span>
      ))}

      <div className="relative mx-auto max-w-7xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
          className="mb-6 flex justify-center"
        >
          <AnimatedLogo size={isSearching ? 80 : 100} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-2 text-sm font-semibold uppercase tracking-widest text-saffron"
        >
          Government of India
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
        >
          Your Gateway to{' '}
          <span className="gradient-text">Bharat Seva</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mx-auto mb-8 max-w-2xl text-lg text-white/85 sm:text-xl"
        >
          Aadhaar, PAN, Passport, GST, jobs, health & more — {services.length}+ official
          portals in one place.
        </motion.p>

        <div className="relative z-20 mx-auto flex justify-center px-2">
          <SearchBar />
        </div>

        <QuickSevaChips />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-white/70"
        >
          {[
            { label: `${services.length}+ Portals`, icon: '🔗' },
            { label: '6 Categories', icon: '📂' },
            { label: 'Live Search', icon: '⚡' },
            { label: 'Official Links', icon: '✅' },
          ].map((stat) => (
            <motion.span
              key={stat.label}
              whileHover={{ scale: 1.08, y: -2 }}
              className="flex cursor-default items-center gap-2 rounded-full bg-white/10 px-3 py-1 backdrop-blur-sm"
            >
              <span>{stat.icon}</span>
              {stat.label}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

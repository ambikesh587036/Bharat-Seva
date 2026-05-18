import { motion } from 'framer-motion'
import { useSearch } from '../context/SearchContext'

const quickTags = [
  { label: 'Aadhaar', query: 'aadhaar' },
  { label: 'PAN', query: 'pan' },
  { label: 'Passport', query: 'passport' },
  { label: 'GST', query: 'gst' },
  { label: 'Voter ID', query: 'voter' },
  { label: 'Railway', query: 'irctc' },
  { label: 'DigiLocker', query: 'digilocker' },
  { label: 'UMANG', query: 'umang' },
]

export default function QuickSevaChips({ onSelect }) {
  const { setQuery } = useSearch()

  const handleClick = (query) => {
    setQuery(query)
    onSelect?.(query)
    document.getElementById('search-results')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="mt-4 flex flex-wrap justify-center gap-2"
    >
      <span className="w-full text-xs text-white/60 sm:w-auto">Popular:</span>
      {quickTags.map((tag, i) => (
        <motion.button
          key={tag.label}
          type="button"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45 + i * 0.04 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleClick(tag.query)}
          className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition hover:border-saffron hover:bg-white/20"
        >
          {tag.label}
        </motion.button>
      ))}
    </motion.div>
  )
}

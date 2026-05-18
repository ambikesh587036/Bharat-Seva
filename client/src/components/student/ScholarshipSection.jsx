import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Filter } from 'lucide-react'
import { scholarshipCategories, filterScholarships } from '../../data/studentScholarships'
import ScholarshipCard from './ScholarshipCard'

export default function ScholarshipSection() {
  const [active, setActive] = useState('all')
  const filtered = useMemo(() => filterScholarships(active), [active])

  return (
    <section id="scholarships" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center"
        >
          <h2 className="text-3xl font-bold sm:text-4xl">
            <span className="gradient-text">Scholarships</span>
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Government and private opportunities — filter by category
          </p>
        </motion.div>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          <Filter className="hidden h-4 w-4 text-slate-400 sm:block" aria-hidden />
          {scholarshipCategories.map((cat) => (
            <motion.button
              key={cat.id}
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActive(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active === cat.id
                  ? 'bg-gradient-to-r from-navy to-indigo-700 text-white shadow-md'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-saffron dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s, i) => (
            <ScholarshipCard key={s.id} scholarship={s} index={i} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-slate-500">No scholarships in this category yet.</p>
        )}
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { Calendar, ExternalLink, GraduationCap } from 'lucide-react'
import { useServiceAccess } from '../../context/ServiceAccessContext'

const typeStyles = {
  government: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  private: 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300',
}

export default function ScholarshipCard({ scholarship, index = 0 }) {
  const { requestServiceAccess } = useServiceAccess()

  const openPortal = () => {
    requestServiceAccess({
      id: scholarship.id,
      title: scholarship.title,
      description: scholarship.description,
      url: scholarship.url,
      category: 'education',
      ministry: scholarship.ministry,
    })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: (index % 6) * 0.05 }}
      whileHover={{ y: -6 }}
      className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-lg dark:border-slate-700 dark:bg-slate-800"
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <span
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize ${typeStyles[scholarship.type] ?? typeStyles.government}`}
        >
          {scholarship.type}
        </span>
        <GraduationCap className="h-5 w-5 text-saffron" aria-hidden />
      </div>

      <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">{scholarship.title}</h3>
      <p className="mb-3 flex-1 text-sm text-slate-600 dark:text-slate-400">{scholarship.description}</p>

      <div className="mb-2 space-y-2 text-xs text-slate-500 dark:text-slate-400">
        <p>
          <span className="font-semibold text-slate-700 dark:text-slate-300">Eligibility: </span>
          {scholarship.eligibility}
        </p>
        <p className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-saffron" />
          <span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">Deadline: </span>
            {scholarship.deadline}
          </span>
        </p>
      </div>

      <p className="mb-4 text-xs text-slate-400">{scholarship.ministry}</p>

      <div className="flex flex-col gap-2 sm:flex-row">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={openPortal}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy to-indigo-700 px-4 py-2.5 text-sm font-semibold text-white"
        >
          Apply Now
          <ExternalLink className="h-4 w-4" />
        </motion.button>
        <a
          href={scholarship.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            e.preventDefault()
            openPortal()
          }}
          className="flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-center text-xs font-medium text-navy hover:border-saffron dark:border-slate-600 dark:text-indigo-300"
        >
          Official site
        </a>
      </div>
    </motion.article>
  )
}

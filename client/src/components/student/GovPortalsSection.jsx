import { motion } from 'framer-motion'
import { Building2, ExternalLink } from 'lucide-react'
import { studentGovPortals } from '../../data/studentGovPortals'
import { useServiceAccess } from '../../context/ServiceAccessContext'

export default function GovPortalsSection() {
  const { requestServiceAccess } = useServiceAccess()

  return (
    <section id="gov-portals" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="text-3xl font-bold sm:text-4xl">
            <span className="gradient-text">Government Portals</span>
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Official student-related websites of India
          </p>
        </motion.div>

        <motion.div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {studentGovPortals.map((portal, i) => (
            <motion.button
              key={portal.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -4 }}
              onClick={() =>
                requestServiceAccess({
                  id: portal.id,
                  title: portal.title,
                  description: portal.description,
                  url: portal.url,
                  category: 'education',
                  ministry: portal.ministry,
                })
              }
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-md transition hover:border-india-green hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
            >
              <Building2 className="mb-3 h-6 w-6 text-india-green" />
              <h3 className="font-bold text-slate-900 dark:text-white">{portal.title}</h3>
              <p className="mt-1 flex-1 text-xs text-slate-500">{portal.description}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-navy dark:text-saffron">
                Visit <ExternalLink className="h-3 w-3" />
              </span>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

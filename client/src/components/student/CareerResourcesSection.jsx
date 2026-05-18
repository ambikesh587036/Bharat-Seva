import { motion } from 'framer-motion'
import * as LucideIcons from 'lucide-react'
import { ExternalLink } from 'lucide-react'
import { careerResources } from '../../data/studentResources'
import { useServiceAccess } from '../../context/ServiceAccessContext'

function ResourceIcon({ name }) {
  const Icon = LucideIcons[name] || LucideIcons.Sparkles
  return <Icon className="h-7 w-7 text-white" aria-hidden />
}

export default function CareerResourcesSection() {
  const { requestServiceAccess } = useServiceAccess()

  return (
    <section id="career-resources" className="bg-slate-50 py-14 dark:bg-slate-900/50 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Student Career Resources
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Build skills, prepare for exams, and land internships
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {careerResources.map((resource, i) => (
            <motion.button
              key={resource.id}
              type="button"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() =>
                requestServiceAccess({
                  id: resource.id,
                  title: resource.title,
                  description: resource.description,
                  url: resource.url,
                  category: 'education',
                  ministry: 'Student Resource',
                })
              }
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-md transition hover:border-saffron hover:shadow-xl dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-indigo-600 shadow-lg transition group-hover:from-saffron group-hover:to-orange-600">
                <ResourceIcon name={resource.icon} />
              </div>
              <h3 className="mb-2 font-bold text-slate-900 dark:text-white">{resource.title}</h3>
              <p className="mb-4 flex-1 text-sm text-slate-600 dark:text-slate-400">
                {resource.description}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-saffron">
                Explore <ExternalLink className="h-4 w-4" />
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}

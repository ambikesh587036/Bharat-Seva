import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'
import { privateScholarshipPlatforms } from '../../data/studentPrivatePlatforms'
import { useServiceAccess } from '../../context/ServiceAccessContext'

export default function PrivatePlatformsSection() {
  const { requestServiceAccess } = useServiceAccess()

  return (
    <section id="private-platforms" className="border-t border-slate-200 bg-gradient-to-b from-white to-slate-50 py-14 dark:border-slate-800 dark:from-slate-950 dark:to-slate-900 sm:py-20">
      <motion.div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Private Scholarship Platforms
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Trusted aggregators — verify each scheme on the provider site
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {privateScholarshipPlatforms.map((platform, i) => (
            <motion.article
              key={platform.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-700 dark:bg-slate-800 sm:flex-row sm:items-center sm:gap-6"
            >
              <div className="mb-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-purple-700 sm:mb-0">
                <Award className="h-7 w-7 text-white" />
              </div>
              <div className="flex-1">
                <span className="rounded-full bg-saffron/15 px-2.5 py-0.5 text-xs font-semibold text-saffron">
                  {platform.highlight}
                </span>
                <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                  {platform.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {platform.description}
                </p>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  onClick={() =>
                    requestServiceAccess({
                      id: platform.id,
                      title: platform.title,
                      description: platform.description,
                      url: platform.url,
                      category: 'education',
                      ministry: platform.title,
                    })
                  }
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 px-4 py-2 text-sm font-semibold text-white"
                >
                  Visit Platform <ExternalLink className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

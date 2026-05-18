import { motion } from 'framer-motion'
import { categories } from '../data/categories'
import { services } from '../data/services'
import CategoryCard from './CategoryCard'

export default function Categories() {
  const counts = categories.reduce((acc, cat) => {
    acc[cat.id] = services.filter((s) => s.category === cat.id).length
    return acc
  }, {})

  return (
    <section id="categories" className="bg-slate-50 py-16 dark:bg-slate-900/50 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Browse by Category
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Explore official government portals organized for your needs
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              index={i}
              serviceCount={counts[cat.id]}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

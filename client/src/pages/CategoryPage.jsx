import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import ServicesGrid from '../components/ServicesGrid'
import { categories } from '../data/categories'
import { getServicesByCategory } from '../data/services'

export default function CategoryPage() {
  const { categoryId } = useParams()
  const category = categories.find((c) => c.id === categoryId)
  const services = useMemo(
    () => (categoryId ? getServicesByCategory(categoryId) : []),
    [categoryId]
  )

  if (!category) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Category not found
        </h1>
        <Link to="/" className="mt-4 inline-block text-indigo-600 hover:underline">
          ← Back to Home
        </Link>
      </div>
    )
  }

  return (
    <>
      <section
        className={`bg-gradient-to-br ${category.gradient} px-4 py-16 text-white`}
      >
        <div className="mx-auto max-w-7xl text-center">
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mb-4 inline-block text-6xl"
          >
            {category.icon}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold"
          >
            {category.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="mt-3 text-white/90"
          >
            {category.description}
          </motion.p>
          <Link
            to="/#categories"
            className="mt-6 inline-block rounded-lg bg-white/20 px-4 py-2 text-sm backdrop-blur-sm hover:bg-white/30"
          >
            ← All Categories
          </Link>
        </div>
      </section>

      <ServicesGrid
        services={services}
        subtitle={`${services.length} official government portals`}
      />
    </>
  )
}

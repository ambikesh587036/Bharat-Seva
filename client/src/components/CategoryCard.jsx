import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function CategoryCard({ category, index = 0, serviceCount }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ scale: 1.04, y: -6 }}
      whileTap={{ scale: 0.98 }}
    >
      <Link
        to={`/category/${category.id}`}
        className={`group relative flex flex-col items-center overflow-hidden rounded-2xl bg-gradient-to-br ${category.gradient} p-6 text-center text-white shadow-lg transition hover:shadow-2xl`}
      >
        <motion.span
          className="mb-3 text-4xl"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
        >
          {category.icon}
        </motion.span>
        <h3 className="text-xl font-bold">{category.name}</h3>
        <p className="mt-2 text-sm text-white/85">{category.description}</p>
        <motion.span
          className="mt-4 rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm"
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.35)' }}
        >
          {serviceCount} portals →
        </motion.span>

        <motion.div
          className="pointer-events-none absolute inset-0 bg-white/10"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.6 }}
        />
      </Link>
    </motion.div>
  )
}

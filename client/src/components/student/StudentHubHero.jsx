import { motion } from 'framer-motion'
import { BookOpen, GraduationCap, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function StudentHubHero() {
  return (
    <section className="gradient-hero relative overflow-hidden px-4 py-14 sm:py-20">
      <motion.div
        className="pointer-events-none absolute -right-16 top-10 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-7xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm text-white backdrop-blur-sm"
        >
          <GraduationCap className="h-4 w-4 text-saffron" />
          Student Career & Scholarship Hub
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
        >
          Build Your Future with{' '}
          <span className="gradient-text">Bharat Seva</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="mx-auto mt-5 max-w-2xl text-lg text-white/85"
        >
          Scholarships, career resources, competitive exams, and official government portals —
          curated for Indian students.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <a
            href="#scholarships"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-saffron to-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-lg"
          >
            <Sparkles className="h-4 w-4" /> Browse Scholarships
          </a>
          <a
            href="#career-resources"
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20"
          >
            <BookOpen className="h-4 w-4" /> Career Resources
          </a>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-medium text-white/90 hover:text-white"
          >
            All Govt Services →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

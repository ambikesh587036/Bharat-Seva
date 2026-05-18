import { motion, AnimatePresence } from 'framer-motion'
import Hero from '../components/Hero'
import Categories from '../components/Categories'
import ServicesGrid from '../components/ServicesGrid'
import UserHub from '../components/UserHub'
import { useSearch } from '../context/SearchContext'
import { getFeaturedServices } from '../data/services'

const featured = getFeaturedServices()

export default function Home() {
  const { query, results, isSearching } = useSearch()

  return (
    <>
      <Hero />

      <UserHub />

      <AnimatePresence mode="wait">
        {isSearching ? (
          <motion.div
            key="search-results"
            id="search-results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="scroll-mt-24 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950"
          >
            <ServicesGrid
              services={results}
              title={`${results.length} Result${results.length !== 1 ? 's' : ''} Found`}
              subtitle={`Showing official portals matching "${query}"`}
            />
          </motion.div>
        ) : (
          <motion.div key="browse" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Categories />
            <section className="bg-white dark:bg-slate-950">
              <ServicesGrid
                services={featured}
                title="Essential Seva"
                subtitle="Sign in when prompted to open official government websites"
              />
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

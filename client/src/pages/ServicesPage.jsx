import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import ServicesGrid from '../components/ServicesGrid'
import { useSearch } from '../context/SearchContext'

export default function ServicesPage() {
  const { query, setQuery, results } = useSearch()
  const [searchParams] = useSearchParams()

  useEffect(() => {
    const q = searchParams.get('q')
    if (q && q !== query) setQuery(q)
  }, [searchParams, query, setQuery])

  return (
    <>
      <section className="bg-gradient-to-br from-navy via-indigo-900 to-slate-900 px-4 py-14 dark:from-slate-900 dark:via-slate-900 dark:to-black">
        <motion.div className="mx-auto max-w-7xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-3xl font-bold text-white sm:text-4xl"
          >
            All Government Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-8 text-white/75"
          >
            {query
              ? `${results.length} results for "${query}"`
              : `Browse ${results.length} official portals across India`}
          </motion.p>
          <div className="relative z-20 mx-auto flex justify-center">
            <SearchBar variant="page" />
          </div>
        </motion.div>
      </section>

      <div id="search-results">
        <ServicesGrid services={results} />
      </div>
    </>
  )
}

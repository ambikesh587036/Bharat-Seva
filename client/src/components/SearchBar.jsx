import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useSearch } from '../context/SearchContext'
import { useServiceAccess } from '../context/ServiceAccessContext'
import { categories } from '../data/categories'

const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]))

export default function SearchBar({
  className = '',
  placeholder = 'Search Aadhaar, PAN, Passport, GST, jobs…',
  variant = 'hero',
}) {
  const { query, setQuery, results, isSearching } = useSearch()
  const { requestServiceAccess } = useServiceAccess()
  const [focused, setFocused] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const navigate = useNavigate()

  const suggestions = results.slice(0, 8)
  const showDropdown = focused && isSearching && suggestions.length > 0

  const scrollToResults = () => {
    requestAnimationFrame(() => {
      document.getElementById('search-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const selectService = (service, openPortal = false) => {
    setQuery(service.title)
    setFocused(false)
    if (openPortal) {
      requestServiceAccess(service)
    } else {
      scrollToResults()
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      selectService(suggestions[activeIndex])
      return
    }
    setFocused(false)
    if (isSearching) {
      scrollToResults()
    } else {
      navigate('/services')
    }
  }

  const handleKeyDown = (e) => {
    if (!showDropdown) {
      if (e.key === 'Enter') handleSubmit(e)
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => (i < suggestions.length - 1 ? i + 1 : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => (i > 0 ? i - 1 : suggestions.length - 1))
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault()
      selectService(suggestions[activeIndex])
    } else if (e.key === 'Escape') {
      setFocused(false)
      setActiveIndex(-1)
    }
  }

  useEffect(() => {
    setActiveIndex(-1)
  }, [query])

  const inputClass =
    variant === 'hero'
      ? 'w-full rounded-2xl border border-white/20 bg-white/95 py-4 pl-12 pr-24 text-slate-800 shadow-xl outline-none transition focus:border-saffron focus:ring-2 focus:ring-saffron/40 dark:border-slate-600 dark:bg-slate-800 dark:text-white'
      : 'w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-24 text-slate-800 shadow-lg outline-none transition focus:border-saffron focus:ring-2 focus:ring-saffron/40 dark:border-slate-600 dark:bg-slate-800 dark:text-white'

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.4 }}
      className={`relative w-full max-w-2xl ${className}`}
    >
      <span className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-lg">
        🔍
      </span>

      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 200)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label="Search government services"
        aria-expanded={showDropdown}
        aria-autocomplete="list"
        className={inputClass}
      />

      {isSearching && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => {
            setQuery('')
            inputRef.current?.focus()
          }}
          className="absolute right-14 top-1/2 z-10 -translate-y-1/2 rounded-full bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-600 hover:bg-slate-300 dark:bg-slate-600 dark:text-slate-200"
        >
          Clear
        </motion.button>
      )}

      <motion.button
        type="submit"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-xl bg-gradient-to-r from-saffron to-orange-600 px-4 py-2 text-sm font-semibold text-white shadow-md"
      >
        Search
      </motion.button>

      <AnimatePresence>
        {showDropdown && (
          <motion.ul
            ref={listRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute left-0 right-0 top-full z-50 mt-2 max-h-80 overflow-auto rounded-2xl border border-slate-200 bg-white py-2 shadow-2xl dark:border-slate-600 dark:bg-slate-800"
            role="listbox"
          >
            {suggestions.map((service, i) => {
              const cat = categoryMap[service.category]
              return (
                <li key={service.id} role="option" aria-selected={i === activeIndex}>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => selectService(service)}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left transition ${
                      i === activeIndex
                        ? 'bg-saffron/15 dark:bg-saffron/20'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="text-xl">{cat?.icon}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-slate-900 dark:text-white">
                        {service.title}
                      </p>
                      <p className="truncate text-xs text-slate-500">{service.ministry}</p>
                    </div>
                    <span
                      role="button"
                      tabIndex={0}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={(e) => {
                        e.stopPropagation()
                        selectService(service, true)
                      }}
                      className="shrink-0 rounded-lg bg-saffron/15 px-2 py-1 text-xs font-semibold text-saffron hover:bg-saffron/25"
                    >
                      Open ↗
                    </span>
                  </button>
                </li>
              )
            })}
            <li className="border-t border-slate-100 px-4 py-2 dark:border-slate-700">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  setFocused(false)
                  scrollToResults()
                }}
                className="w-full text-center text-sm font-medium text-navy hover:text-saffron dark:text-indigo-300"
              >
                View all {results.length} results ↓
              </button>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>

      {focused && isSearching && suggestions.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-full mt-2 w-full rounded-xl bg-white px-4 py-3 text-center text-sm text-slate-500 shadow-lg dark:bg-slate-800"
        >
          No matches for &quot;{query}&quot;. Try Aadhaar, PAN, or GST.
        </motion.p>
      )}
    </motion.form>
  )
}

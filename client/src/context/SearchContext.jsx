import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { searchServices } from '../data/services'

const SearchContext = createContext(null)

export function SearchProvider({ children }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const urlQuery = searchParams.get('q') || ''
  const [query, setQueryState] = useState(urlQuery)

  const setQuery = useCallback(
    (value) => {
      setQueryState(value)
      const trimmed = value.trim()
      setSearchParams(trimmed ? { q: trimmed } : {}, { replace: true })
    },
    [setSearchParams]
  )

  const results = useMemo(() => searchServices(query), [query])
  const isSearching = query.trim().length > 0

  return (
    <SearchContext.Provider value={{ query, setQuery, results, isSearching }}>
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const ctx = useContext(SearchContext)
  if (!ctx) throw new Error('useSearch must be used within SearchProvider')
  return ctx
}

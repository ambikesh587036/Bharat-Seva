import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { services } from '../data/services'
import { useAuth } from './AuthContext'

const UserActivityContext = createContext(null)

function storageKey(base, userId) {
  return `${base}-${userId || 'guest'}`
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function UserActivityProvider({ children }) {
  const { user } = useAuth()
  const uid = user?.id || 'guest'

  const [favorites, setFavorites] = useState([])
  const [history, setHistory] = useState([])
  const [visitCounts, setVisitCounts] = useState({})

  useEffect(() => {
    setFavorites(readJson(storageKey('bharat-seva-favorites', uid), []))
    setHistory(readJson(storageKey('bharat-seva-history', uid), []))
    setVisitCounts(readJson(storageKey('bharat-seva-visits', uid), {}))
  }, [uid])

  const serviceMap = useMemo(
    () => Object.fromEntries(services.map((s) => [s.id, s])),
    []
  )

  const toggleFavorite = useCallback(
    (serviceId) => {
      setFavorites((prev) => {
        const next = prev.includes(serviceId)
          ? prev.filter((id) => id !== serviceId)
          : [...prev, serviceId]
        writeJson(storageKey('bharat-seva-favorites', uid), next)
        return next
      })
    },
    [uid]
  )

  const isFavorite = useCallback(
    (serviceId) => favorites.includes(serviceId),
    [favorites]
  )

  const recordVisit = useCallback(
    (service) => {
      setHistory((prev) => {
        const filtered = prev.filter((h) => h.id !== service.id)
        const entry = {
          id: service.id,
          title: service.title,
          url: service.url,
          category: service.category,
          visitedAt: Date.now(),
        }
        const next = [entry, ...filtered].slice(0, 20)
        writeJson(storageKey('bharat-seva-history', uid), next)
        return next
      })

      setVisitCounts((prev) => {
        const next = { ...prev, [service.id]: (prev[service.id] || 0) + 1 }
        writeJson(storageKey('bharat-seva-visits', uid), next)
        return next
      })
    },
    [uid]
  )

  const favoriteServices = useMemo(
    () => favorites.map((id) => serviceMap[id]).filter(Boolean),
    [favorites, serviceMap]
  )

  const historyServices = useMemo(
    () => history.map((h) => serviceMap[h.id]).filter(Boolean),
    [history, serviceMap]
  )

  const mostVisitedServices = useMemo(() => {
    return Object.entries(visitCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([id]) => serviceMap[id])
      .filter(Boolean)
  }, [visitCounts, serviceMap])

  return (
    <UserActivityContext.Provider
      value={{
        favoriteServices,
        historyServices,
        mostVisitedServices,
        toggleFavorite,
        isFavorite,
        recordVisit,
        visitCounts,
      }}
    >
      {children}
    </UserActivityContext.Provider>
  )
}

export function useUserActivity() {
  const ctx = useContext(UserActivityContext)
  if (!ctx) throw new Error('useUserActivity must be used within UserActivityProvider')
  return ctx
}

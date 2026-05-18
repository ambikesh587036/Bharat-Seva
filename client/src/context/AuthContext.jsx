import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'bharat-seva-user'
const USERS_KEY = 'bharat-seva-users'

const AuthContext = createContext(null)

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login')

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setUser(JSON.parse(saved))
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [])

  const persistUser = useCallback((u) => {
    setUser(u)
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u))
    else localStorage.removeItem(STORAGE_KEY)
  }, [])

  const openAuth = useCallback((mode = 'login') => {
    setAuthMode(mode)
    setAuthModalOpen(true)
  }, [])

  const closeAuth = useCallback(() => setAuthModalOpen(false), [])

  const signup = useCallback(
    ({ name, email, password }) => {
      const users = loadUsers()
      if (users.some((u) => u.email === email.toLowerCase())) {
        return { ok: false, error: 'An account with this email already exists.' }
      }
      const newUser = {
        id: crypto.randomUUID(),
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        createdAt: Date.now(),
      }
      users.push(newUser)
      saveUsers(users)
      const { password: _, ...safe } = newUser
      persistUser(safe)
      setAuthModalOpen(false)
      return { ok: true, user: safe }
    },
    [persistUser]
  )

  const login = useCallback(
    ({ email, password }) => {
      const users = loadUsers()
      const found = users.find(
        (u) => u.email === email.toLowerCase() && u.password === password
      )
      if (!found) {
        return { ok: false, error: 'Invalid email or password.' }
      }
      const { password: _, ...safe } = found
      persistUser(safe)
      setAuthModalOpen(false)
      return { ok: true, user: safe }
    },
    [persistUser]
  )

  const logout = useCallback(() => persistUser(null), [persistUser])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        authModalOpen,
        authMode,
        openAuth,
        closeAuth,
        setAuthMode,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useServiceAccess } from '../context/ServiceAccessContext'

export default function AuthModal() {
  const {
    authModalOpen,
    authMode,
    closeAuth,
    setAuthMode,
    login,
    signup,
  } = useAuth()
  const { onAuthSuccess, pendingService } = useServiceAccess()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const reset = () => {
    setError('')
    setName('')
    setEmail('')
    setPassword('')
  }

  const handleClose = () => {
    reset()
    closeAuth()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result =
      authMode === 'signup'
        ? signup({ name, email, password })
        : login({ email, password })

    setLoading(false)
    if (!result.ok) {
      setError(result.error)
      return
    }
    reset()
    if (pendingService) onAuthSuccess()
  }

  if (!authModalOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[80] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={handleClose}
        />
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-slate-900"
        >
          <motion.div className="h-1.5 bg-gradient-to-r from-saffron via-white to-india-green" />

          <div className="p-6">
            <div className="mb-6 flex gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              {['login', 'signup'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setAuthMode(mode)
                    setError('')
                  }}
                  className={`flex-1 rounded-lg py-2 text-sm font-semibold capitalize transition ${
                    authMode === mode
                      ? 'bg-white text-navy shadow dark:bg-slate-700 dark:text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                  }`}
                >
                  {mode === 'login' ? 'Sign In' : 'Sign Up'}
                </button>
              ))}
            </div>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {authMode === 'login' ? 'Welcome back' : 'Create your account'}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {pendingService
                ? `Sign in to open ${pendingService.title}`
                : 'Access official government portals securely'}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {authMode === 'signup' && (
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Full name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                    placeholder="Your name"
                  />
                </div>
              )}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                  placeholder="you@email.com"
                />
              </div>
              <motion.div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Password
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                  placeholder="••••••••"
                />
              </motion.div>

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-900/30 dark:text-red-300"
                >
                  {error}
                </motion.p>
              )}

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full rounded-xl bg-gradient-to-r from-navy to-indigo-700 py-3 font-semibold text-white shadow-lg disabled:opacity-60"
              >
                {loading ? 'Please wait…' : authMode === 'login' ? 'Sign In' : 'Create Account'}
              </motion.button>
            </form>

            <button
              type="button"
              onClick={handleClose}
              className="mt-4 w-full text-center text-sm text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
